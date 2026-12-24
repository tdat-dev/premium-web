## 05. Frontend engineering, chất lượng render và hiệu năng (22 phép kiểm tra)

F03, F08 và F20 gộp vào V03, V17 và A19 tương ứng. Không tính hai lần.

Đây là các tiểu lỗi tái hiện được của layout jank, responsive, state và tương tác, không phải 22 loại thẩm mỹ độc lập. Nguồn là tài liệu kỹ thuật gốc; các nhãn chẩn đoán mô tả lỗi chứ không phải tuyên bố mọi lỗi là do AI.

- **F01. Unsized Media**: ảnh tải muộn đẩy tiêu đề/nút xuống. Đặt width/height hoặc aspect-ratio phù hợp; đo CLS khi cold load. [web.dev Optimize CLS](https://web.dev/articles/optimize-cls).
- **F02. Late Content Injection**: banner/ads/embed/toolbar đến muộn chen trên phần user đang đọc. Reserve space hoặc chèn ở vị trí ít gây dịch; đo cả SPA/postload. [web.dev](https://web.dev/articles/optimize-cls).
- **F04. FOIT/FOUT**: chữ trống hoặc nháy đổi font. font-display, preload tài nguyên thực sự quan trọng, đủ glyph; test cold cache và mạng chậm. [web.dev font loading](https://web.dev/articles/optimize-webfont-loading).
- **F05. LCP-image Lazy Loading**: hero chính vẫn trống vì lazy-load. Lazy ảnh ngoài màn, ưu tiên đúng tài nguyên chính sau profile. [web.dev LCP](https://web.dev/articles/optimize-lcp).
- **F06. Resource Discovery Waterfall**: đợi JS/CSS mới biết ảnh/font chính ở đâu. Giúp browser phát hiện từ HTML hoặc preload có mục đích; xem Network waterfall. [web.dev LCP](https://web.dev/articles/optimize-lcp).
- **F07. Image Resolution Mismatch**: thumbnail vỡ hoặc mobile tải ảnh desktop khổng lồ. srcset/sizes đúng độ rộng/density; xem currentSrc, bytes và ảnh thật. [web.dev responsive images](https://web.dev/articles/serve-responsive-images).
- **F09. Main-thread Blocking**: tap không phản hồi vì JS đồng bộ nặng. Chia tác vụ/yield hoặc worker khi phù hợp, feedback sớm, trace long task; không chỉ đo network. [web.dev INP](https://web.dev/articles/optimize-inp).
- **F10. Layout Thrashing**: JS viết DOM rồi đo lại trong vòng lặp làm giật scroll/drag. Batch read/write, giảm layout work, xem trace. [web.dev](https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing).
- **F11. Layout-triggering Animation**: chuyển width/top/height làm cả vùng layout nhảy. Ưu tiên transform/opacity nếu không cần reflow thật; test trace. [web.dev animations](https://web.dev/articles/animations-guide).
- **F12. Blanket Transition**: transition: all làm cỡ, viền, màu đổi chậm ngoài ý muốn. Chỉ định property cần chuyển. [Vercel guidelines](https://vercel.com/design/guidelines).
- **F13. Compositor Layer Overpromotion**: will-change/translateZ(0) ở mọi card làm quá nhiều layer. Chỉ promote khi có bottleneck đã đo, dọn sau animation. [web.dev animations](https://web.dev/articles/animations-guide).
- **F14. Uninterruptible Animation**: mở/đóng nhanh mà drawer phải chạy hết animation cũ. Cho hủy/đảo và resolve đúng state; thử đảo liên tục. [Vercel guidelines](https://vercel.com/design/guidelines).
- **F15. Scroll Chaining Leak**: cuộn tới cuối drawer/chat thì nền cuộn theo. Containment vào vùng đúng task; không tắt hành vi back-swipe/pull-to-refresh vô cớ. [MDN overscroll](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior).
- **F16. Mobile Viewport-height Trap**: 100vh khiến CTA nằm dưới thanh địa chỉ/keyboard. Cân nhắc svh/dvh, vùng nội dung cuộn được, thử lúc chrome mở/đóng. [MDN length](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length).
- **F17. Safe-area Collision**: nút nằm dưới notch/home indicator/keyboard. env(safe-area-inset-*), test thiết bị/xoay thật; đừng giả định mọi API keyboard giống nhau. [MDN env](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env).
- **F18. Flex/Grid Intrinsic-size Overflow**: email/ID dài ép panel tràn dù grid 1fr. min-width:0/minmax(0,1fr) khi phù hợp, wrap/truncate có cách xem đầy đủ, đo overflow. [MDN flex](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex), [grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-columns).
- **F19. Stacking-context Trap**: menu nằm dưới header dù z-index rất lớn. Kiểm tra stacking context do ancestor, dùng layer hợp lý hoặc native dialog; không tăng z-index tùy tiện. [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Positioned_layout/Stacking_context).
- **F21. Hydration Mismatch / Fake First Paint**: HTML đầu đẹp nhưng re-render đổi nhãn, layout hoặc mất input/focus. Đồng nhất initial SSR/client, thử mạng chậm và tương tác ngay. [React hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot).
- **F22. Unstable List Keys**: sort/add/remove dòng khiến input hoặc checkbox chuyển sang bản ghi khác. Stable record ID; nhập A rồi reorder/xóa thử. [React rendering lists](https://react.dev/learn/rendering-lists).
- **F23. Out-of-order Fetch Race**: request cũ về muộn ghi đè query mới. Bỏ stale response/cancel hoặc data layer có cơ chế đúng, đảo thứ tự response trong test. [React effects](https://react.dev/learn/you-might-not-need-an-effect).
- **F24. Spinner Flash/Flicker**: request cực nhanh vẫn chớp loading, đổi label/width gây nhảy. Delay có chủ đích khi phù hợp, giữ layout; ưu tiên feedback trách nhiệm nếu thao tác có rủi ro. [Vercel guidelines](https://vercel.com/design/guidelines).
- **F25. Duplicate-submit Race**: double-click Save hoặc Checkout sinh 2 yêu cầu nguy hiểm. Pending feedback, đúng in-flight guard/idempotency ở backend; test double tap và retry với fixture. [Vercel guidelines](https://vercel.com/design/guidelines); idempotency là suy luận kỹ thuật cần xác nhận trên backend thật.

**Đo lường:** Web Vitals ngưỡng tốt field p75 phân theo desktop/mobile: LCP ≤ 2,5s, INP ≤ 200ms, CLS ≤ 0,1. Không lấy một screenshot hay Lighthouse cold load làm chứng minh. INP là thời gian tới paint tiếp, không phải mọi network result; CLS đo layout shift ngoài mong đợi. [web.dev Web Vitals](https://web.dev/articles/vitals).

**Dừng tìm:** 2 vòng Chrome/web.dev, React, MDN, Vercel và tài liệu CSS; các mục tiếp theo chủ yếu lặp triệu chứng ở thao tác cụ thể. Đây là chẩn đoán kỹ thuật, không phải AI fingerprint.

---
