# Phần I. 84 anti-pattern đã nhận diện trước đó

Bảng chỉ mục nhanh để đọc kèm các kiểm tra chuyên sâu của Phần II. Đây là tên chẩn đoán tổng hợp cho AI agent, không phải tên chuẩn quốc tế của mọi mục.

### Phân cấp và bố cục (1–15)
1. Header Bloat: đầu trang nhồi tiêu đề, nhãn, mô tả, KPI, nút.
2. Hero Misuse: biến CRUD/ERP thành landing.
3. Eyebrow Overuse: nhãn viết hoa phía trên mọi tiêu đề.
4. Redundant Page Chrome: breadcrumb/module/tên trang lặp lại.
5. KPI Theater: ô số liệu lớn nhưng không giúp quyết định.
6. Information Redundancy: một thông tin lặp ở nhiều khối.
7. Frankenstein Layout: ghép widget không có mạch đọc.
8. Hierarchy Inversion: phụ nổi hơn chính.
9. Content Dispersion: thông tin có quan hệ nằm xa nhau.
10. Whitespace Bloat: khoảng trắng chiếm không gian nhiệm vụ.
11. Mobile-first Overscaling: phóng to mobile để lấp desktop.
12. Template-driven Layout: mọi trang cùng hero/cards/CTA.
13. Synthetic Symmetry: ép các vùng bằng nhau dù ưu tiên khác nhau.
14. Visual Noise: quá nhiều vật cạnh tranh chú ý.
15. False Minimalism: giấu chức năng cần thiết để trông gọn.

Nguồn nhóm: [NN/g, Vague Prototyping](https://www.nngroup.com/articles/vague-prototyping/); [Apple WWDC26](https://developer.apple.com/videos/play/wwdc2026/250/); [Material desktop](https://m3.material.io/foundations/desktop); [Atlassian page header](https://atlassian.design/components/page-header/usage).

### Thành phần (16–29)
16. Card Soup / Cardification: mọi thông tin đều trong card.
17. Nested Cards: khung lồng khung.
18. Bento Grid Overuse: chia ô theo trend dù không có quan hệ dữ liệu.
19. Badge/Pill Overload: tag, chip, pill tràn lan.
20. Accent Rails: sọc màu dọc trang trí trên card/menu/alert.
21. Border Noise: viền quanh mọi khối.
22. Separator Proliferation: đường kẻ vô ích.
23. Icon Soup: icon cho mọi nhãn.
24. Icon Tile Overuse: icon lớn trong ô màu bo góc ở mọi tính năng.
25. Ornamental UI: sao, chấm, mũi tên, số thứ tự chỉ làm cảnh.
26. CTA Competition: mọi action đều nổi như nhau.
27. Toolbar Clutter: quá nhiều nút và nhóm điều khiển.
28. Sidebar Dominance: điều hướng nổi hơn vùng làm việc.
29. Navigation Duplication: nhiều kiểu nav lặp chức năng.

Nguồn nhóm: [Google design review](https://design.google/library/reviewing-the-design-review); [Linear 2026](https://linear.app/now/behind-the-latest-design-refresh); [Vercel Design.md](https://vercel.com/design.md); [Refactoring UI](https://refactoringui.com/). Các quy tắc thương hiệu cụ thể không phải lệnh cấm mọi dự án.

### Màu và vật liệu (30–42)
30. AI-default Palette: palette đang thịnh hành dùng bất kể thương hiệu.
31. Color Overload: nhiều màu nhấn cùng cạnh tranh.
32. Semantic Color Dilution: màu trạng thái dùng cho trang trí.
33. Arbitrary Gradient: gradient không có ý nghĩa.
34. Gradient Text: tiêu đề chuyển màu vô cớ.
35. Glow/Neon Overload: vệt sáng quanh mọi component.
36. Decorative Background: lưới/blob/họa tiết không liên quan.
37. Glassmorphism Overload: kính chồng kính, kính phủ nội dung đọc.
38. Radius Monoculture: mọi vật đồng độ bo.
39. Shadow Overload: bóng đổ giả chiều sâu khắp nơi.
40. Token Drift: mỗi màn một bộ token tự chế.
41. Low Contrast: chữ/điều khiển khó đọc trên nền.
42. Color-only States: chỉ màu biểu thị trạng thái.

Nguồn nhóm: [Apple Materials](https://developer.apple.com/design/human-interface-guidelines/materials); [Liquid Glass](https://developer.apple.com/videos/play/wwdc2025/219/); [Material color roles](https://m3.material.io/styles/color/the-color-system/); [YouTube rounding & ambient](https://blog.youtube/inside-youtube/youtube-ambient-color-mode-visual-language-redesign/); [Impeccable catalog](https://impeccable.style/slop/).

### Chữ, spacing và nội dung (43–55)
43. Font Soup: nhiều font không cùng hệ phân cấp.
44. Default Typography: typography mặc định thiếu art direction.
45. Oversized Display Type: tiêu đề quá lớn/mảnh không phù hợp tác vụ.
46. Flat Hierarchy: chữ đồng cỡ/đậm không phân biệt vai trò.
47. Monospace Abuse: font code cho nhãn thường.
48. Bad Optical Spacing: leading/tracking chật hoặc lỏng.
49. Broken Localization: mất glyph/dấu, cắt chữ.
50. Weak Alignment: lệch trục, baseline và căn dữ liệu.
51. Spacing Inconsistency: khoảng cách tùy hứng.
52. Uncomfortable Line Length: dòng đọc quá dài/chật.
53. Copy Redundancy: mô tả, label, hướng dẫn lặp ý.
54. Generic Marketing Copy: lời hoa mỹ nhưng không có nội dung cụ thể.
55. Generic/Fake Imagery: ảnh/mockup không liên quan hoặc sai sự thật.

Nguồn nhóm: [Apple Typography](https://developer.apple.com/design/human-interface-guidelines/typography); [NN/g AI Prototyping](https://www.nngroup.com/articles/ai-prototyping/); [Refactoring UI](https://refactoringui.com/); [Andrija Prelec, cập nhật 18/12/2026](https://supercharge.design/blog/60-signs-of-ai-slop-in-ui-design).

### ERP và workspace (56–68)
56. Wrong Data Pattern: dùng card thay bảng khi cần đối chiếu.
57. Chartjunk: biểu đồ/trang trí không thêm thông tin.
58. Fake Metrics: bịa số, testimonial hoặc biểu đồ.
59. Poor Scan Path: trường dữ liệu không theo luồng đọc.
60. Numeric Misalignment: số tiền/lượng căn không nhất quán.
61. Lost Table Context: cuộn mất tên bản ghi/cột.
62. Row Action Clutter: quá nhiều nút mỗi dòng.
63. Filter Soup: nhiều filter ngang hàng.
64. Hidden Active Filters: không rõ bộ lọc đang áp dụng.
65. Workspace Context Loss: không thấy tenant/dự án/role.
66. Permission Confusion: không biết thiếu quyền hay điều kiện.
67. Detail Context Loss: mở chi tiết mất list/filter/scroll/focus.
68. Empty-state Theater: hình minh họa rỗng lớn nhưng không có bước tiếp.

Nguồn nhóm: [IBM Carbon data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines); [PatternFly filters](https://www.patternfly.org/patterns/filters/design-guidelines/); [Primary-detail](https://www.patternfly.org/patterns/primary-detail/design-guidelines/); [SAP Fiori](https://www.sap.com/design-system/fiori-design-web/v1-148/discover/frameworks/sap-fiori-elements/list-report/list-report-header-sap-fiori-elements).

### Tương tác, usability, frontend (69–84)
69. Inconsistent Affordance: cùng kiểu control nhưng hành xử khác.
70. Unpredictable Control Placement: cùng action nằm chỗ khác nhau.
71. Navigation Depth: điều hướng lồng quá nhiều tầng vô lý.
72. Feature Overload: tùy chọn nâng cao hiện tất cả.
73. Modal Sprawl: popup cho mọi thao tác, modal chồng modal.
74. Interaction Friction: quá nhiều bước/xác nhận thừa.
75. Icon Ambiguity: icon khó đoán thiếu tên.
76. Placeholder-as-label: mất label khi nhập.
77. Vague Error/CTA: nút hoặc lỗi không rõ hậu quả/cách sửa.
78. Alert Fatigue: toast/badge/cảnh báo dày đặc.
79. Dead Controls: nút giả, thao tác không hoạt động.
80. State Blindness: bỏ loading, empty, error, disabled, success.
81. Motion Overload: fade/bounce/scroll animation làm phí thời gian.
82. Layout Jank: nhảy/giật khi tải hoặc thao tác.
83. Responsive Breakage: tràn/cắt/lỗi reflow.
84. Keyboard/Focus Failure: sai tab, mất focus, nút quá nhỏ.

Nguồn nhóm: [YouTube UX 2026](https://blog.youtube/inside-youtube/design-principles-use-put-creators-center-stage/); [Emil Kowalski](https://emilkowal.ski/ui/you-dont-need-animations); [Vercel guidelines](https://vercel.com/design/guidelines); [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

---

# Phần II. Các phép kiểm tra chuyên sâu



---
