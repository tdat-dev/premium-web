## Phụ lục kiểm chứng: năm điểm không được coi là lỗi thị giác

1. **Screenshot baseline laundering:** baseline tự cập nhật sau regression. Cố định browser/OS/fonts/fixture, review diff. Test ảnh không chứng minh UX tốt. [Playwright snapshots](https://playwright.dev/docs/test-snapshots).
2. **Automation false pass:** dùng JS click/force click vượt overlay/disabled. Ưu tiên actionability mặc định, assert kết quả UI và state/API. [Playwright actionability](https://playwright.dev/docs/actionability).
3. **Happy-path mock illusion:** mock luôn 200, không hề kiểm lỗi hoặc business invariant. Inject timeout/403/409/500 phù hợp; tách mock suite khỏi tích hợp sandbox. [Playwright mock](https://playwright.dev/docs/mock).
4. **Browser snapshot monoculture:** pass Chromium desktop không đảm bảo Safari/Firefox/iOS. Chọn target theo audience và [Baseline](https://web.dev/baseline/), test thiết bị và công nghệ hỗ trợ phù hợp; không ép từng pixel giống nhau. [GDS browsers/devices](https://www.gov.uk/service-manual/technology/designing-for-different-browsers-and-devices).
5. **Preference-as-proof / engagement proxy fallacy:** agents tự chấm đẹp hoặc click nhiều không đồng nghĩa dễ dùng. Chọn nhiệm vụ và chỉ số trước, cùng dữ liệu/role/viewport, đo completion, lỗi, thời gian và cảm nhận người thật. [Google HEART](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/), [GDS usability benchmark](https://www.gov.uk/service-manual/measuring-success/usability-benchmarking-a-website-or-whole-service), [Microsoft experimentation](https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-during-experiment-stage/).

---

# Phần IV. Nhật ký 10 lượt rà cuối
