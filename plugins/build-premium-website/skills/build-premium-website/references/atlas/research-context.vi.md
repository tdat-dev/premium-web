# UI/UX Anti-Slop Atlas 2026 | FINAL

**377 URL tham chiếu khác nhau** trong tài liệu (có nhiều URL của cùng một tổ chức/nghiên cứu; không phải 377 nghiên cứu độc lập).

**Phạm vi:** bộ tham chiếu cuối được chốt sau 10 lượt rà chuyên đề bổ sung ngày 24/12/2026, trên nền 315 bản ghi đã được tổng hợp trước đó. Đọc cả tài liệu như một atlas tra cứu, không phải danh sách lệnh cấm áp cho mọi website.

**Kết quả: 389 bản ghi = 315 trước đó + 74 kiểm tra có điều kiện bổ sung.** 10 lượt chuyên đề do 5 trợ lý phụ thực hiện, sau đó đối chiếu và hợp nhất. 9 tiêu chí phương pháp mới (3 ở lượt 2, 6 ở lượt 8) không cộng vào số bản ghi; các kiểm tra chuyên biệt có thể là subtype của nhóm cũ, không phải các khái niệm độc lập tuyệt đối.

| Lượt | Phạm vi | Bản ghi giữ |
|---|---|---:|
| 1 | Micro-craft và font | 5 |
| 2 | Đánh giá thiết kế (3 phương pháp riêng) | 0 |
| 3 | Workspace nghiệp vụ, editor, map | 11 |
| 4 | Commerce, UGC và discovery | 12 |
| 5 | Accessibility và i18n | 14 |
| 6 | Thiết bị, browser, PDF | 5 |
| 7 | Frontend runtime + dữ liệu | 7 |
| 8 | QA (6 phương pháp riêng) | 0 |
| 9 | Trust, provenance và agent security | 8 |
| 10 | Web chuyên ngành và public services | 12 |

Những đề xuất lặp IME, grapheme, collation, text-selection, các quy tắc WCAG đã có và các biến thể thiếu bằng chứng được hợp nhất; không thêm ID để chạy theo số lượng. Hai lượt phương pháp không tăng số lỗi giao diện nhưng tăng độ tin cậy kiểm chứng.

## Sử dụng hiệu quả

1. **Chọn nhiệm vụ thật và người sử dụng trước:** họ cần tìm, đọc, quyết định, hay thay đổi gì? Chọn đúng loại giao diện, không dùng landing grammar cho workspace hoặc dashboard grammar cho bài viết.
2. **Chọn phạm vi kiểm:** surface, trạng thái, ngôn ngữ, thiết bị, quyền, dữ liệu và rủi ro. Các bảng routing dưới đây dẫn đến nhóm ID phù hợp. Không nạp mọi kiểm tra vào mỗi lần sửa nhỏ.
3. **Phân biệt chặn release, lỗi UX và gu:** P0 nếu có bằng chứng sai tiền/dữ liệu/quyền, an toàn, hoặc thao tác sai hậu quả lớn; P1 nếu task thất bại, không đọc/tiếp cận được, dữ liệu hoặc context biến mất; P2 nếu visual craft/template/density cần xem lại. Không gán P0/P1 chỉ từ từ khóa.
4. **Thiết kế bằng mục đích, không bắt chước hãng:** giữ sự rõ ràng và tính quen thuộc hữu ích, giải thích vì sao chọn hình, hệ màu, chất liệu, cỡ chữ và nhịp bố cục. Style Apple, Google, Linear, YouTube chỉ là tham chiếu có ngữ cảnh; không nhập toàn bộ ngôn ngữ của họ vào web khác.
5. **Thử và đối chứng:** mockup → implementation → rendered desktop/mobile/thử tương tác → người phản biện độc lập → sửa → test lại cùng dữ liệu/role/viewport. Chỉ gọi human study khi có người thật; agent độc lập không đại diện thị hiếu cộng đồng.
6. **Ghi bằng chứng:** vị trí/trạng thái, ID, dấu hiệu, ảnh hoặc kết quả thao tác, mức độ, sửa, kết quả sau sửa và hạn chế. Không coi lint im lặng, không lỗi console hoặc screenshot đẹp là đủ để release.

## Routing theo loại trang

| Bề mặt | Ưu tiên ngoài baseline 84 |
|---|---|
| Landing, marketing, portfolio | Visual V, S, B, C; đúng offer/CTA/demo thật; D/W/N cho mobile và tải tài nguyên; T nếu thanh toán/thu thông tin. |
| Editorial, tài liệu, public service | V/C typography, I tìm kiếm/IA, A/D/L trợ năng, Q form; S/M nhận diện nội dung/tìm bài, H help/public services, W/N browser/back/offline/print nếu cần. |
| Commerce/booking | S/M commerce, Q form/giá, T/R trust, E/H deadline/booking/transaction, I/A/D/L/N; thử cả hủy, lỗi và phiên mới. |
| ERP, CRM, finance, admin, HR | E/K scope/quyền/dữ liệu, Q tỷ lệ/form/chart, I controls, A/D/L, W/J runtime, H nếu chuyên ngành; kiểm nghiệp vụ fixture, xem header có cản nội dung không. |
| Workspace, calendar, editor, file manager | E/K drafts/concurrency, I interaction, Q dependency/import, A/D/L/N, W/J; thử task dài, undo và cross-role. |
| AI/chat/agent | T/R source/context/agency/stop, E precommit, W/J error/rollback, A/D/L; thử model fail, scope thay đổi và các bước thực hiện giả lập. |
| Design system, nhiều brand/locale | V/B/C, A/D/L, W/J/N; kiểm variant cần thiết, theme, typography đa ngôn ngữ, component runtime và governance. |

Phần IV: C (cụ thể hóa typography), K (workspace), M (commerce/UGC), L (accessibility/i18n), N (thiết bị), J (runtime), R (trust/AI), H (web chuyên ngành). Nhóm bổ sung ở Phần IV có phạm vi riêng; bảng này không thay thế việc mở đúng nhóm đang áp dụng. Với tính năng mới, chạy những tiêu chí có liên quan; với bug nhỏ, chỉ mở vùng bị ảnh hưởng và gate hồi quy, không tái thiết kế toàn site.

### Khi gặp “một đống nhãn và thẻ phía trên” trong ví dụ giả lập

- Chẩn đoán *Content Clutter* (thông tin không cần thiết) và *Design Clutter* (thông tin hữu ích bố trí kém), không đánh đồng số lượng dữ liệu với độ rối.
- Cho agent vẽ hai bố cục cùng dữ liệu, giữ title, ngữ cảnh thật và action chính; mỗi KPI cần phục vụ một quyết định cụ thể. Nếu không, bỏ hoặc chuyển vào đúng vùng.
- Đo từ viewport đến control/task đầu tiên, hoàn thành cùng nhiệm vụ ở 1440×900 và 390×844; so desktop và mobile trước/sau, keyboard và trạng thái. Không đề ra một số pixel giới hạn toàn ngành.
- Giữ KPI thật nếu dashboard là nơi giám sát; giữ hero có nội dung, không quy mọi header/corner/card/gradient/serif thành slop.

## Prompt chốt cho coding agent

> Xác định đối tượng, nhiệm vụ chính, dữ liệu, bề mặt và quyền trước khi vẽ. Chọn các nhóm ID phù hợp từ Atlas, dùng phần baseline để rà nhanh, mở kiểm tra chuyên sâu theo tình huống. Không nhồi card, badge, eyebrow, KPI, sidebar hay hero theo công thức; không cấm hình thức có ích thật. So các phương án cấu trúc, dùng hệ màu, typography, ảnh và chuyển động có chủ đích, bảo đảm ngôn ngữ và theme mục tiêu. Kiểm dữ liệu và quyền thật, trạng thái lỗi, boundary, keyboard và viewport nhỏ. Tự làm đến khi có browser evidence, nhờ người phản biện độc lập nhìn cùng task/fixture; sửa và xác nhận lại. Mỗi phát hiện đưa ID, vị trí, ảnh hoặc kết quả test, mức độ và phương án sửa. Không tự chứng nhận thị hiếu người thật, WCAG toàn site, production hoặc chất lượng thẩm mỹ chỉ vì detector/AI reviewer chấm pass.

## Phạm vi và sự trung thực

Bộ này giảm các điểm mù phổ biến, không thể chứng minh đã bao phủ mọi giao diện, mọi tiêu chuẩn mới, mọi ngành, từng biến thể hệ điều hành hay mọi người dùng. Các mục bổ sung là phép thử có ngữ cảnh (một số là chuyên biệt của nhóm đã có), không phải những lỗi độc lập tuyệt đối hay ước lượng tần suất AI tạo ra. Nghiên cứu thị hiếu có thể khác theo audience, loại website và thời điểm; tiêu chuẩn normative cũng có ngoại lệ, điều kiện áp dụng và mức conformance cụ thể. Không coi ngôn ngữ bản địa được hỗ trợ là đạt chỉ vì font có cmap. Các tiêu chí an toàn chuyên ngành, tuân thủ pháp luật và bảo mật backend phải được đánh giá riêng.

**Trạng thái:** nghiên cứu và tổng hợp, không tuyên bố đã triển khai hay test toàn bộ site. Điểm mù header audit đã được tái hiện ở 3 fixture HTML (Phần III). Repo skill không thay đổi trong vòng nghiên cứu (trước khi tích hợp vào phiên bản 1.15.0).

---

# Phần tham chiếu I–III (nền tảng 315 bản ghi trước lượt cuối)

**Bản này giữ toàn bộ 227 mục gốc ở Phần I, II; bổ sung 88 bản ghi sau gap audit (Phần III) và phụ lục QA.**

**Ngày nghiên cứu: 24/12/2026.** Tài liệu dành cho người thiết kế frontend và AI coding agents, để chẩn đoán website landing, commerce, editorial, consumer web app, ERP, CRM và workspace nội bộ. Không thay thế một cuộc đánh giá sản phẩm hoặc nghiên cứu người dùng thật.

### Cách đọc

- **Phần III:** gap audit bổ sung 88 kiểm tra: 20 form/data, 24 trust/AI, 22 môi trường/truy cập, 12 brand/craft/governance, 10 runtime. Thêm phụ lục phương pháp kiểm chứng không tính vào 315.

- **Phần I:** chỉ mục 84 nhóm lỗi đã tổng hợp trước đó.
- **Phần II:** 143 tiêu chí chi tiết hơn, gồm 24 visual craft, 27 interaction/IA, 25 enterprise, 25 accessibility và bản địa hóa, 22 frontend engineering, 20 AI/commerce/editorial.
- Từ 152 ứng viên chuyên sâu của sáu hướng nghiên cứu, đã hợp nhất 9 trường hợp trùng chéo. **227 bản ghi có ID riêng**, không phải 227 “lệnh cấm” hoặc 227 khái niệm độc lập tuyệt đối. Nhiều mục là tiêu chí con kiểm thử được của một nhóm lớn trong 84 mục trước.
- 156 URL tài liệu khác nhau trong các mục trước phần dẫn nguồn bổ sung (bao gồm trang tài liệu phiên bản khác nhau, không phải 156 nhóm nghiên cứu độc lập). Mỗi mục mới có dấu hiệu, cách xử lý và link nguồn; công cụ kỹ thuật/ứng dụng do đội nghiên cứu suy ra được ghi nhãn khi phù hợp.
- Hai vòng cho mỗi hướng: (1) nguồn chính chủ theo chuyên môn, (2) nguồn cụ thể về lỗi/điều kiện/ngoại lệ. Các kết quả cuối bắt đầu lặp nguyên lý hoặc là biến thể phụ; dừng ở mức bão hòa tương đối của phạm vi này. Không thể rà hết mọi website, tài liệu nội bộ hoặc mọi ngành/ngôn ngữ.
- **Phân biệt:** lỗi chức năng, dữ liệu, accessibility hoặc niềm tin phải sửa khi có bằng chứng; tín hiệu thẩm mỹ chỉ gợi ý xem lại ngữ cảnh; một style quen thuộc không chứng minh thiết kế do AI tạo. Một số tên tiếng Anh là nhãn chẩn đoán tổng hợp để prompt dễ; không gán nguyên văn chúng cho các hãng.
- Không áp WCAG cho mọi lời khuyên thẩm mỹ, không dùng một số đo hoặc screenshot để tuyên bố cả app dễ dùng. Các hướng dẫn Apple native/Google Material/YouTube/Vercel theo nền tảng và sản phẩm; chuyển giao nguyên lý, giữ kiểm chứng của web thực tế.

### Những phát hiện nguồn gốc đáng đọc trước

1. [Huei-Hsin Wang, NN/g: Prompt to Design Interfaces, 5/12/2025](https://www.nngroup.com/articles/vague-prototyping/) và [AI Prototyping in Real Design Contexts](https://www.nngroup.com/articles/ai-prototyping/): nghiên cứu tình huống giao diện AI thật, nêu bố cục chắp vá, thành phần lặp, luồng phi logic, số liệu to ít giá trị, sai phân cấp. [Phương pháp 14 công cụ và 2 tình huống](https://www.nngroup.com/articles/testing-ai-methodology/). Kết quả là đánh giá theo nhiệm vụ, không xếp hạng thẩm mỹ cho tất cả model hiện tại.
2. [Google Design: The Next Interface](https://design.google/library/the-next-interface-gemini): chia sẻ quá trình chỉnh art direction của các designer Gemini/DeepMind; tập trung đúng chủ thể, không để mặc định model quyết định visual, tránh photorealism gây hiểu sai. Bản thử nghiệm được mô tả chưa phải bằng chứng tác động UX đại diện.
3. [Loïc Sander và Jiang, Apple WWDC20: The Details of UI Typography](https://developer.apple.com/videos/play/wwdc2020/10175/): kiểm tra chữ ở kích thước thực và theo optically adjusted font, không chỉ tên font.
4. [YouTube Sans](https://design.google/library/youtube-sans-font): case study xử lý hình dạng và độ đậm chữ trong bối cảnh/light-dark, minh chứng rằng Dark Mode không chỉ đảo màu.
5. [Charlie Aufmann và Maxime Heckel, Linear 12/03/2026](https://linear.app/now/behind-the-latest-design-refresh): giảm cạnh tranh thị giác, khôi phục sự nhất quán ở vùng điều khiển.
6. [John Phamous, Vercel Design Engineer 25/06/2026](https://vercel.com/blog/teaching-agents-product-design-at-vercel): đóng gói quyết định có lý do, quy tắc máy kiểm được và phản biện dựa trên bằng chứng, không cho agent sao chép code mà không biết tại sao.
7. [Jonathan Terleski, YouTube VP UX, 13/08/2026](https://blog.youtube/inside-youtube/design-principles-use-put-creators-center-stage/): đưa nội dung lên trước, giảm chrome và giữ hành vi quen thuộc.
8. [Apple WWDC26 Principles of Great Design](https://developer.apple.com/videos/play/wwdc2026/250/), [Google M3 Expressive research](https://design.google/library/expressive-material-design-google-research): đơn giản không đồng nghĩa cắt sạch chi tiết; biểu cảm có mục đích và thử nghiệm trong ngữ cảnh.
9. [Paul Bakaus, Impeccable by Design 02/07/2026](https://www.paulbakaus.com/impeccable-by-design/) và [catalog](https://impeccable.style/slop/), [Andrija Prelec cập nhật 18/12/2026](https://supercharge.design/blog/60-signs-of-ai-slop-in-ui-design): quan sát của practitioner về dấu hiệu AI, không phải thống kê đại diện thị hiếu. Ban tuyệt đối gradient, serif/card chỉ đẩy model sang cliché khác.
10. [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [web.dev Core Web Vitals](https://web.dev/articles/vitals): dùng khi đánh giá accessibility và hiệu năng có thể kiểm thử; không dùng đánh đồng với mỹ thuật.

### Ưu tiên khi kiểm tra một project có header quá tải

- **P0 (chặn):** sai số tiền/số lượng/role/tenant hoặc hiển thị nhầm bản ghi; thao tác gây hậu quả sai; tạo dữ liệu trùng; bịa dữ liệu thành công/đã xử lý. Kiểm tra E01, E07–E11, E14, E18, E22, E24, F22, F23, F25. Severity phụ thuộc hậu quả thực, không mặc định mọi lần xuất hiện đều P0.
- **P1 (phải sửa nếu lỗi thực):** không hoàn thành nhiệm vụ, không sử dụng được bằng đầu vào hỗ trợ, ngôn ngữ hỗ trợ bị sai, focus bị mất, text cắt ở zoom, người dùng không thấy trạng thái cần thiết, mất dữ liệu. Kiểm tra A01–A25 có áp dụng, I10, I15, I24–I26, E12, F01–F25 theo tác vụ.
- **P2 (chẩn đoán chất lượng/gu thị giác):** header bloat, KPI thừa, dàn trang template, cards/rails/labels lặp, optical size, concentric corner, crop, sai art direction, spacing. Sửa theo bố cục và dữ liệu thực. Tín hiệu có thể lên P1 nếu gây lỗi nhiệm vụ/đọc.
- **Bắt đầu từ task, không bắt đầu từ card:** cho người dùng nhìn thấy vùng cần làm ngay, giữ thông tin tại chỗ phục vụ quyết định, thử 2 bố cục nếu thiết kế mới. Thí dụ lịch tuần: chỉ giữ tiêu đề “Tuần làm việc”, phạm vi ngày/điều khiển và hành động tạo việc cần thiết; không lặp workspace, eyebrow, mô tả và KPI vô nghĩa. Không loại KPI thật được sử dụng để chọn việc.

### Prompt nguyên tắc dành cho AI agent

> Hãy đọc mục tiêu sản phẩm, dữ liệu, vai trò, ngôn ngữ và hành động chính trước rồi chọn cấu trúc phù hợp. Đừng dựng hero, eyebrow, KPI, card, badge, CTA, icon hay glass theo công thức chung. Mỗi thành phần phải có lý do xuất hiện, biết điều gì cần đọc hoặc bấm trước. Không bịa dữ liệu hay khả năng. Kiểm tra những ID trong atlas áp dụng dự án, theo luồng chính và vùng nhìn thực tế. Với mỗi phát hiện ghi vị trí, dấu hiệu nhìn thấy, nguyên nhân, cách sửa, mức độ, nguồn và phép thử sau sửa; loại mục không áp dụng có lý do. Phân biệt vấn đề gu, accessibility và correctness. Kiểm thử desktop/mobile, trạng thái, nội dung dài và locale phù hợp; không tuyên bố đạt khi chưa kiểm chứng. Giữ trải nghiệm hiện có, không đổi cấu trúc hoặc làm UI nhạt chỉ để tránh một từ khóa.

---



---

# Phần III. Rà khoảng trống lần hai (24/12/2026)

Sau khi hoàn tất 227 mục, mở thêm năm hướng nghiên cứu theo phạm vi khác nhau. 99 ứng viên do năm người nghiên cứu đưa ra (23 form/data, 24 trust/AI, 22 thiết bị/truy cập, 12 craft/governance, 18 runtime/QA). Giữ 88 bản ghi có điều kiện hoặc phép thử bổ sung, hợp nhất 6 ứng viên vào mục đã có (choice control, chart accessibility, legend, back, offline, progressive enhancement); tách 5 tiêu chí kiểm chứng phương pháp sang phụ lục, không cộng vào số kiểm tra giao diện. Tổng mới **315 bản ghi**. Đây là danh mục phân tầng, không phải 315 lỗi loại trừ nhau; 4 mục trong nhóm craft/governance thiên về quy trình và không phải fingerprint. Không tuyên bố đã đọc mọi nguồn trên internet. Sau các lượt quét bổ sung kết quả bắt đầu lặp. Tại thời điểm nghiên cứu, chưa triển khai nội dung vào skill và chưa đánh giá thực tế toàn bộ ứng dụng.

## Điều cần sửa trong cách đánh giá vẻ đẹp

**Không đồng nhất nhiều thông tin với thiết kế loạn.** Lewis và Sauro (2024) phát triển thang Perceived Clutter of Websites (PCW) có 5 mục, phân biệt hai dạng: nội dung thừa và cách trình bày nội dung hữu ích thiếu tổ chức. Cả hai đòi cách sửa khác nhau: bỏ thông tin không phục vụ nhiệm vụ, hoặc sắp xếp lại thông tin thật cần dùng. Nghiên cứu tập trung consumer websites; nếu áp cho ERP cần kiểm lại với audience. [Nghiên cứu gốc](https://measuringu.com/wp-content/uploads/2024/06/2024_MeasuringThePerceivedClutterOfWebsites.pdf).

**Cấu trúc quen thuộc không đồng nghĩa cũ; trông lạ không đồng nghĩa tốt.** Tuch và cộng sự, trong nghiên cứu có Google/YouTube UX Research (2012), dùng 119 ảnh chụp website ở lần thí nghiệm đầu; yếu tố phức tạp và mức thuộc về loại website ảnh hưởng đánh giá hấp dẫn rất nhanh. Đây là nhận định ban đầu trên ảnh chụp của thời điểm nghiên cứu, không phải bằng chứng 2026 rằng ai cũng thích minimalism hay chuyển đổi tốt hơn. [Google Research](https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/). Trong thiết kế biểu cảm hiện đại, Google thử thay cách trình bày playlist và có tình huống người dùng không nhận ra nội dung: cách làm khác biệt vẫn phải giữ cues nhận diện. [Material 3 Expressive Research](https://design.google/library/expressive-material-design-google-research).

**Thử visual search, không nhìn qua rồi tự chấm điểm.** Putkonen và cộng sự (2025) nghiên cứu eye tracking trên 900 GUI thật với 84 người; loại giao diện, target có mặt hay không và dạng cue ảnh hưởng thời gian tìm mạnh hơn độ phức tạp đơn thuần. Chọn nhiệm vụ thực rồi đo tìm được đúng target, mất bao lâu, có nhầm hay không. Không suy ra người dùng nhìn cố định top-left hoặc mọi thứ cần ở đó. [Nghiên cứu gốc](https://www.sciencedirect.com/science/article/pii/S1071581925000400). Jahanian, Keshvari và Rosenholtz (2018) tìm thấy người tham gia có thể phân loại website và định vị một số vùng trong một lần nhìn ngắn; không chứng minh có thể đọc toàn nội dung trong 120ms. [Nghiên cứu](https://link.springer.com/article/10.1186/s41235-018-0099-2).

### Khoảng trống xác minh được trong chính Premium Web

Đã chạy nguyên script audit-ai-slop v1.1.0 của bản skill 1.14.4 trên **ba HTML giả lập**, không phải ảnh thật và không phải kết quả test browser. Script mặc định thừa nhận chỉ kiểm regex, không đánh giá runtime/gu. Kết quả:

| Fixture | Quy tắc NUMBER_ROW_TEMPLATE |
|---|---|
| Header cao 690px, breadcrumb, eyebrow, title/mô tả, 3 chỉ số và CTA | 1 advisory |
| Header y nguyên, thêm bảng ngay sau header | 0 advisory |
| Header gọn, title/CTA, cùng bảng | 0 advisory |

Nguyên nhân: rule bỏ qua file có một từ dashboard, role application hoặc thẻ table, nhằm tránh báo sai KPI cần thiết trong ứng dụng. Chỉ cần thêm table, hai header khác nhau đều im lặng; rule eyebrow cũng cần ít nhất 3 nhãn. Đây là **điểm mù cụ thể**, không phải tuyên bố mọi detector sai. [Script lịch sử trên GitHub (1.14.4)](https://github.com/tdat-dev/premium-web/blob/f8c9d59a03778d3f14ef51c9e5d43f6aa6a302f1/skills/build-premium-website/scripts/audit-ai-slop.mjs).

Phép thử cần bổ sung khi triển khai skill: giữ cùng dữ liệu, vai trò, theme và nhiệm vụ, so hình A/B tại desktop 1440×900 và mobile 390×844. Ghi chiều cao header và vị trí pixel đầu tiên của control/nội dung thực sự cần thiết, xác minh hoàn thành task cả keyboard; reviewer phải nói từng KPI giúp quyết định gì. Landing có hero chính đáng, ERP cần filter và dữ liệu, dashboard giám sát có thể cần KPI; không có một giới hạn số pixel dùng cho tất cả. Dùng nguồn [Carbon data-table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines), [Apple principles](https://developer.apple.com/design/human-interface-guidelines/design-principles/), [Google design review](https://design.google/library/reviewing-the-design-review). Chưa chạy A/B render ở vòng nghiên cứu này.

### Định nghĩa dừng tìm

Từng hướng quét nguồn sơ cấp, so danh mục cũ và phát hiện mới; kết quả lặp hoặc là subtype nhỏ thì nhập vào mục hiện có. Không biến tên gọi thành lệnh cấm, và không chuyển thêm phần dài này thành instruction bắt buộc phải nạp trong mọi task. Khi đóng gói cho agents nên dùng router theo loại sản phẩm, bề mặt, nhiệm vụ và rủi ro; nhóm critical truth/security/accessibility có gate phù hợp, visual craft là đánh giá theo ngữ cảnh, test cần bằng chứng render. Một kiểm tra không áp dụng phải được loại trừ có lý do thay vì tạo giao diện chỉ để thỏa điểm số.


---
