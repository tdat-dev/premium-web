#!/usr/bin/env node
// Copyright (c) 2026 ByteWaker. Apache-2.0. See LICENSE and NOTICE.
// Local deterministic fixture-policy oracle; not a production authorization implementation.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const file = process.argv[2] ?? fileURLToPath(new URL('../assets/benchmarks/workspace-fixture.json', import.meta.url));
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const clone = () => JSON.parse(JSON.stringify(data));
const get = (rows, id) => rows.find(row => row.id === id);
const date = x => /^\d{4}-\d{2}-\d{2}$/.test(x) && !Number.isNaN(Date.parse(x));
const kinds = { customer:'customers', order:'orders', invoice:'invoices', member:'members' };

function invariant(d) {
  assert.equal(d.schemaVersion, 1);
  assert(date(d.asOf));
  assert.equal(new Set(d.tenants).size, d.tenants.length);
  assert(d.tenants.length >= 2);
  for (const key of ['actors', ...Object.values(kinds)]) {
    assert(Array.isArray(d[key]));
    assert.equal(new Set(d[key].map(x => x.id)).size, d[key].length, key + ' duplicate IDs');
    for (const x of d[key]) {
      assert(d.tenants.includes(x.tenant), key + ' unknown tenant');
      if (key !== 'actors') assert(Number.isInteger(x.version) && x.version >= 1, key + ' invalid version');
    }
  }
  for (const a of d.actors) assert(Array.isArray(d.grants[a.role]), 'unknown role');
  for (const c of d.customers) {
    assert(date(c.due));
    assert.equal(get(d.actors, c.assignee)?.tenant, c.tenant, 'foreign assignee');
  }
  for (const o of d.orders) {
    assert.equal(get(d.customers, o.customer)?.tenant, o.tenant, 'foreign order customer');
    assert.equal(get(d.actors, o.creator)?.tenant, o.tenant, 'foreign creator');
    assert(Number.isSafeInteger(o.quantity) && o.quantity > 0);
    assert(Number.isSafeInteger(o.unitPrice) && o.unitPrice >= 0);
    assert.equal(o.total, o.quantity * o.unitPrice, 'order total mismatch');
    assert(['draft','submitted','approved'].includes(o.state));
  }
  for (const i of d.invoices) {
    const order = get(d.orders, i.order);
    assert.equal(order?.tenant, i.tenant, 'foreign invoice order');
    assert.equal(i.amount, order.total, 'invoice amount mismatch');
    assert(Number.isSafeInteger(i.paid) && i.paid >= 0 && i.paid <= i.amount);
    assert.equal(i.state, i.paid === i.amount ? 'paid' : 'pending');
    if (i.paid) assert.equal(order.state, 'approved', 'payment before approval');
  }
  for (const m of d.members) {
    const a = get(d.actors, m.actor);
    assert.equal(a?.tenant, m.tenant);
    assert.equal(m.role, a.role);
    assert(Array.isArray(d.grants[m.role]));
  }
}

function permit(d, actor, kind, action, row) {
  const a = get(d.actors, actor);
  if (!a || !row || a.tenant !== row.tenant) return false;
  if (!(d.grants[a.role] ?? []).includes(action + ':' + kind)) return false;
  if (kind === 'order' && action === 'approve' && actor === row.creator) return false;
  if (kind === 'member' && action === 'role' && row.protected) return false;
  return true;
}
function read(d, actor, kind, id) {
  const row = get(d[kinds[kind]], id);
  return permit(d, actor, kind, 'read', row) ? {...row} : null;
}
function mutate(d, a, kind, action, id, version, next) {
  const row = get(d[kinds[kind]], id);
  if (!permit(d,a,kind,action,row)) return 'denied';
  if (row.version !== version) return 'conflict';
  if (kind === 'order') {
    if (action === 'submit' && row.state === 'draft') row.state = 'submitted';
    else if (action === 'approve' && row.state === 'submitted') row.state = 'approved';
    else return 'invalid-state';
  } else if (kind === 'invoice' && action === 'pay') {
    if (get(d.orders,row.order)?.state !== 'approved' || row.state !== 'pending') return 'invalid-state';
    row.paid = row.amount; row.state = 'paid';
  } else if (kind === 'customer' && action === 'assign') {
    if (get(d.actors,next)?.tenant !== row.tenant) return 'denied';
    row.assignee = next;
  } else if (kind === 'member' && action === 'role') {
    if (!d.grants[next]) return 'invalid-state';
    row.role = next; get(d.actors,row.actor).role = next;
  } else return 'invalid-state';
  row.version++;
  return 'ok';
}

invariant(data);
const d = clone();
const unchanged = () => JSON.stringify(d);
const before = unchanged();
assert.equal(read(d,'seller-a','customer','c-201'), null, 'cross-tenant read');
assert.equal(mutate(d,'seller-a','customer','assign','c-101',1,'seller-b'),'denied');
assert.equal(unchanged(),before, 'denial mutated input');
const overdue = d.customers.filter(x=>read(d,'seller-a','customer',x.id) && x.due < d.asOf);
assert.deepEqual(overdue.map(x=>x.id), ['c-101']);
assert.equal(mutate(d,'seller-a','customer','assign','c-101',1,'approver-a'),'ok');
assert.equal(mutate(d,'seller-a','customer','assign','c-101',1,'seller-a'),'conflict');
console.log('PASS CRM: scoped overdue search, same-tenant assignment, foreign denial, stale version');

const beforeERP = unchanged();
assert.equal(mutate(d,'approver-a','invoice','pay','i-101',1),'invalid-state');
assert.equal(mutate(d,'approver-a','order','approve','o-102',1),'denied');
assert.equal(mutate(d,'approver-a','order','approve','o-201',1),'denied');
assert.equal(unchanged(),beforeERP);
assert.equal(mutate(d,'seller-a','order','submit','o-101',1),'ok');
assert.equal(mutate(d,'approver-a','order','approve','o-101',2),'ok');
assert.equal(mutate(d,'approver-a','invoice','pay','i-101',1),'ok');
assert.equal(mutate(d,'approver-a','invoice','pay','i-101',2),'invalid-state');
console.log('PASS ERP: submit, distinct approver, linked invoice, sandbox payment state, duplicate denied');

const beforeAdmin = unchanged();
assert.equal(mutate(d,'viewer-a','member','role','m-101',1,'viewer'),'denied');
assert.equal(read(d,'admin-a','member','m-201'),null);
assert.equal(unchanged(),beforeAdmin);
const bulk = ['m-101','m-102','m-201'].map(id => mutate(d,'admin-a','member','role',id,1,'viewer'));
assert.deepEqual(bulk,['ok','denied','denied']);
assert.equal(permit(d,'seller-a','customer','assign',get(d.customers,'c-101')),false,'revoked permission');
invariant(d);
console.log('PASS Admin: mixed bulk outcomes, protected member, tenant denial, role revocation');

// Negative controls: malformed fixture mutations must trigger invariant checks.
for (const corrupt of [
  x => {x.orders[0].total++;},
  x => {x.invoices[0].order='o-201';},
  x => {x.customers[0].assignee='seller-b';},
  x => {x.members[0].role='viewer';}
]) {
  const bad = clone(); corrupt(bad); assert.throws(()=>invariant(bad));
}
console.log('PASS negative controls: 4 corrupted fixtures rejected');
console.log('WORKSPACE-FIXTURE: PASS (synthetic oracle only; not real backend, UI or agent benchmark)');
