# 01. Visual craft, typography và art direction: 24 kiểm tra bổ sung

Ngày đối chiếu: 24/12/2026. Đây là các dấu hiệu kiểm tra cụ thể, không phải 24 bằng chứng một giao diện do AI tạo ra. **Nhãn tổng hợp** là tên chẩn đoán do chúng tôi đặt theo nguyên lý/tình huống của tác giả; không gán nhãn đó cho tác giả. **Trực tiếp** nghĩa là nguồn thực sự mô tả cơ chế hoặc ví dụ tương ứng. Một số mục là phép kiểm tra sâu hơn của một nhóm rộng trong 84 mục cũ, nhưng có tiêu chí sửa khác nhau, không chỉ đổi tên.

## A. Typography nhìn gần, ở kích thước thật (V01–V07)

### V01. Optical-size mismatch (nhãn tổng hợp)
- Dấu hiệu: lấy đúng một hình dáng display font cho cả hero 60px lẫn label 11px, hậu quả là chữ nhỏ đóng kín nét/khoang chữ và khó đọc dù đủ glyph.
- Sửa/kiểm: chọn Text/Display size hợp lý hoặc font có trục `opsz` hỗ trợ; xem thật các kích thước nhỏ/lớn, không bắt buộc font nào cũng có trục này.
- Nguồn: Loïc Sander (Apple Design Team), [WWDC20: The details of UI typography](https://developer.apple.com/videos/play/wwdc2020/10175/) trực tiếp mô tả glyph, tracking và tỷ lệ đứng thay đổi theo optical size. [Google Sans Flex](https://design.google/library/google-sans-flex-font) nói rõ trục opsz chỉnh nét/x-height ở cỡ nhỏ.

### V02. Dark-text halation / grade mismatch
- Dấu hiệu: đúng cùng cỡ/độ đậm chữ nhưng chữ trắng trên nền tối cảm giác phình và nhòe hơn chiều ngược lại; thin strokes hoặc mật độ chữ không ổn.
- Sửa/kiểm: xem mẫu chữ thực tế ở cả hai theme, có thể tinh chỉnh grade/weight hoặc tracking khi font hỗ trợ; không giảm tương phản dưới ngưỡng vì muốn dịu mắt. Không giả định mọi màn hình gặp hiệu ứng giống nhau.
- Nguồn: [YouTube Sans case study](https://design.google/library/youtube-sans-font) trực tiếp mô tả ảo giác này và các grade standard/overlay/dark (đây là giải pháp của YouTube, không phải tiêu chuẩn bắt buộc web).

### V03. Fallback metric mismatch (nhãn tổng hợp)
- Dấu hiệu: vẫn hiển thị đủ ký tự nhưng font thay thế có x-height/tỷ lệ thân chữ khác, tiêu đề nhảy cỡ/đổi dòng khi đường truyền chậm hoặc khi gặp script khác.
- Sửa/kiểm: chọn fallback có metric tương tự; có thể kiểm tra `font-size-adjust` theo x-height ở browser hỗ trợ, thử cả trước/sau khi font tải và nội dung hỗn hợp. Đây là vấn đề khác với thiếu glyph.
- Nguồn: [Chrome/Interop 2024](https://web.dev/blog/interop-2024-wrapup) trực tiếp giải thích font-size-adjust giúp giữ kích thước chữ cảm nhận khi fallback.

### V04. Unbalanced headline / typographic widow
- Dấu hiệu: tiêu đề 2–4 dòng để một từ ngắn lủng lẳng ở dòng cuối, bố cục bất cân dù tổng chiều dài chữ hợp lệ.
- Sửa/kiểm: chọn giới hạn độ rộng, cắt câu hoặc dùng `text-wrap: balance` có fallback khi phù hợp cho tiêu đề ngắn; đừng ép toàn body. Kiểm từng breakpoint và ngôn ngữ.
- Nguồn: Adam Argyle minh họa before/after thực tế, [Chrome for Developers CSS text-wrap: balance](https://developer.chrome.com/docs/css-ui/css-text-wrap-balance); chính tác giả lưu ý cân dòng không thu hẹp container và có thể bất lợi bên trong card có viền.

### V05. Inappropriate line-height scaling (nhãn tổng hợp)
- Dấu hiệu: mọi cỡ chữ đều chung line-height 1.2/1.5; đoạn rộng khó tìm dòng mới, tiêu đề lớn lại có khe quá rộng.
- Sửa/kiểm: thử leading phù hợp độ dài dòng và cỡ chữ; đoạn dài rộng cần đủ khoảng để quay mắt sang dòng sau, display có thể chặt hơn nhưng không chèn dấu tiếng Việt. Khác với khoảng cách bất kỳ: đây là quy tắc tỷ lệ cỡ chữ x chiều rộng.
- Nguồn: Adam Wathan & Steve Schoger, [Refactoring UI: Line-height is proportional](https://refactoringui.com/previews/line-height-is-proportional/) trực tiếp giải thích hai tỷ lệ đối lập này. Không biến con số ví dụ thành mặc định.

### V06. Justification rivers
- Dấu hiệu: đoạn căn đều hai lề bị kéo giãn từ, các khe trắng nối thành đường dọc làm mắt mất dòng.
- Sửa/kiểm: ưu tiên căn theo đầu dòng phù hợp ngôn ngữ ở cột hẹp; full justification vẫn hợp editorial khi ngắt từ và khoảng trắng được xử lý tốt. Xem nhiều đoạn thật, với zoom và locale.
- Nguồn: [W3C Approaches to full justification](https://www.w3.org/International/articles/typography/justification/) mô tả nhiều quy tắc theo ngôn ngữ; [WCAG Visual Presentation](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html) là tiêu chí AAA, không coi căn đều mặc định luôn vi phạm AA.

### V07. Linguistic line-breaking failures (nhãn tổng hợp)
- Dấu hiệu: dấu đóng ngoặc/dấu kết câu bắt đầu dòng, ép từ theo khoảng trắng Latin ở script khác, chia chữ tại điểm sai ngữ pháp hoặc tách cụm số và đơn vị khó hiểu.
- Sửa/kiểm: khai báo lang đúng; cho browser dùng quy tắc line-break/hyphenation của script, dùng no-wrap ở cụm ngắn có nghĩa khi cần nhưng không khóa cả hàng và tránh chèn break cứng vào nội dung dịch.
- Nguồn: [W3C Approaches to line breaking](https://www.w3.org/International/articles/typography/linebreak.en) trực tiếp mô tả vị trí ngắt dòng, dấu câu và điều chỉnh theo script; tách số/đơn vị là ứng dụng suy ra.

## B. Optical craft của icon/component (V08–V13)

### V08. Metric centering versus optical centering
- Dấu hiệu: icon tam giác play, mũi tên, icon bất đối xứng đã căn tuyệt đối theo box nhưng mắt vẫn thấy lệch về một phía.
- Sửa/kiểm: căn theo khối thị giác của nét, điều chỉnh padding hoặc khoảng bù rất nhỏ; giữ hit target không lệch. So sánh thực tế với icon kế bên, không sửa mọi icon theo một offset cứng.
- Nguồn: Apple [HIG Icons](https://developer.apple.com/design/human-interface-guidelines/icons) trực tiếp phân biệt căn hình học và căn quang học, minh họa nhóm glyph có kích thước thị giác khác nhau.

### V09. Icon-to-type weight mismatch (nhãn tổng hợp)
- Dấu hiệu: cùng một toolbar icon nét quá đậm hoặc mảnh so với nhãn, trên danh sách icon 24px hình nhỏ nhẹ khác hẳn hình nhiều nét.
- Sửa/kiểm: harmonize stroke/visual weight, không chỉ đặt mọi SVG cùng một width/height; cân trọng lượng với text cạnh nó, trừ khi cố ý nhấn.
- Nguồn: Apple [HIG Icons](https://developer.apple.com/design/human-interface-guidelines/icons), trực tiếp nói về optical dimensions và consistent stroke weight.

### V10. Micro-icon detail collapse (nhãn tổng hợp)
- Dấu hiệu: một icon minh họa chi tiết 64px bị thu còn 16px, nét biến thành nhiễu, lỗ nhỏ hoặc chữ bên trong mất đọc.
- Sửa/kiểm: tạo phiên bản ít chi tiết hơn cho size thật, đơn giản silhouette, viền đủ rõ cả nền sáng/tối; thử kích thước dùng trong toolbar, table, favicon. Không áp một hạn mức chi tiết máy móc cho toàn web.
- Nguồn: [Google Noto 3D Emoji design process](https://design.google/library/noto-3d-emoji-design) mô tả chi tiết bị nhiễu ở 18px và thử tương phản cạnh; Apple HIG Icons mô tả tối giản phiên bản 16px cho document icon.

### V11. Nonconcentric corner nesting
- Dấu hiệu: card bo 16px chứa hình inset cũng bo 16px cách mép 5px, góc nhìn bị bó hoặc phình, khoảng trống giữa hai đường cong không đều. Đây là lỗi tương quan hình học ngay cả khi radius từng phần đúng token.
- Sửa/kiểm: nếu cần hai góc cùng tâm thì inner radius xấp xỉ outer radius trừ inset bằng nhau; tính theo mép/border thật, tránh áp công thức cho vùng bất đối xứng hoặc góc độc lập.
- Nguồn: [WWDC25: Get to know the new design system](https://developer.apple.com/videos/play/wwdc2025/356/) trực tiếp giải thích concentric layouts, pinched/flared corners (chuyển nguyên lý sang web, không bê API SwiftUI).

### V12. Directional mirroring mistakes
- Dấu hiệu: RTL đảo hết logo, checkmark hoặc ảnh, nhưng control theo hướng đọc lại không đổi; người dùng lẫn hướng trở về.
- Sửa/kiểm: dùng logical properties, chỉ đảo điều khiển có ý nghĩa phụ thuộc hướng; giữ dấu/bản sắc logo không phụ thuộc hướng. Thử cả layout và nội dung thực RTL.
- Nguồn: Apple [HIG Right to left](https://developer.apple.com/design/human-interface-guidelines/right-to-left) trực tiếp đưa logo/checkmark và icon cần đảo như ví dụ.

### V13. Origin-blind motion (nhãn tổng hợp)
- Dấu hiệu: menu bật ra từ tâm màn hình mặc dù mở qua góc của một nút, cảm giác nổi ngẫu nhiên; không biết quan hệ giữa phần điều khiển và popup.
- Sửa/kiểm: nếu dùng animation, xác định transform-origin dựa vị trí trigger và popover thực, đảm bảo giảm chuyển động; không cần animation nếu không hỗ trợ hiểu không gian.
- Nguồn: Emil Kowalski, [7 Practical Animation Tips](https://emilkowal.ski/ui/7-practical-animation-tips) mục origin-aware animation có minh họa trực tiếp. Lỗi là nguồn gốc/định hướng không logic, ngay cả animation ngắn.

## C. Art direction, thương hiệu và hình ảnh (V14–V21)

### V14. Logo-as-content dominance (nhãn tổng hợp)
- Dấu hiệu: logo thương hiệu chiếm chỗ lớn hoặc chèn vào action thật, ví dụ FAB chứa logo mà không biểu thị thao tác; vừa lãng phí không gian vừa mơ hồ.
- Sửa/kiểm: logo ở touchpoint cấp cao như app bar/splash khi cần hoặc dạng rút gọn; nội dung brand làm việc thông qua typography/hình ảnh, nút nghiệp vụ biểu thị hành động. Landing nhận diện thương hiệu có thể chủ đích lớn hơn.
- Nguồn: [Google Design: Expressing Brand in Material](https://design.google/library/staying-true-to-your-identity-material-branding) trực tiếp nói về các vị trí/logo không cản pattern tương tác.

### V15. Brand asset identity drift (nhãn tổng hợp)
- Dấu hiệu: light/dark/compact favicon mỗi phiên bản thay biểu tượng cốt lõi, không nhận ra cùng thương hiệu; không chỉ đổi màu theme.
- Sửa/kiểm: giữ lõi silhouette/mark, cung cấp phiên bản contrast/scale phù hợp; xem cả nhỏ, theme và touchpoints. Logo responsive được phép giản lược có chủ ý.
- Nguồn: Apple [HIG App icons](https://developer.apple.com/design/human-interface-guidelines/app-icons/) trực tiếp yêu cầu core visual features ổn định qua appearance variants; [Google evolving identity](https://design.google/library/evolving-google-identity) minh hoạ G icon có bù optical khi nhỏ.

### V16. Illustration-family collision (nhãn tổng hợp)
- Dấu hiệu: ảnh màu neon, icon outline lạnh, hình 3D bóng nhựa và ảnh tĩnh vật film hạt trộn mà không có quan hệ, kể cả từng ảnh riêng có chất lượng.
- Sửa/kiểm: quy định ánh sáng, framing, nhiệt màu, mức hiện thực, hoặc grid/type thống nhất nếu cần đa phong cách chủ đích. Không ép tất cả vào một preset nghệ thuật.
- Nguồn: [Google Design: Expressing Brand in Material](https://design.google/library/staying-true-to-your-identity-material-branding) trực tiếp nói imagery/iconography/graphics phải cùng hệ; [Google art directors Emily Blank, Jefferson Cheng, Shannon May](https://design.google/library/why-google-needs-art-directors) phản đối one-size-fits-all.

### V17. Focal-point crop failure (nhãn tổng hợp)
- Dấu hiệu: tấm desktop rộng mang chủ thể rõ, mobile crop center làm mất mặt, sản phẩm hay quy mô công trình; thumbnail cắt đúng điểm quan trọng.
- Sửa/kiểm: đặt vị trí chủ thể, crop/aspect ratio theo vùng thật; nếu cần dùng `picture` với crop nguồn khác, `srcset/sizes` cho kích thước; không dùng crop đánh mất thông tin sản phẩm.
- Nguồn: [web.dev Prescriptive syntaxes](https://web.dev/learn/images/prescriptive/) trực tiếp minh hoạ art-directed responsive images với crop hẹp/chủ thể; ví dụ cắt sản phẩm là suy ra.

### V18. Text baked into images
- Dấu hiệu: headline hoặc thông tin giá/địa chỉ nằm trong JPEG/AI image, bị sai dấu, không chọn được/không dịch/không reflow, hoặc thumbnail text không đọc.
- Sửa/kiểm: để text thực trong DOM và image làm nhiệm vụ hình; ngoại lệ logotype hoặc nội dung cần giữ hình nguyên gốc, có text alternative thích hợp.
- Nguồn: [web.dev Responsive images](https://web.dev/articles/responsive-images) trực tiếp khuyến cáo không đặt heading/contact information vào ảnh do không responsive/accessibility.

### V19. Uniform sharpness / foreground-background flattening
- Dấu hiệu: mọi chi tiết ảnh đều cùng nét, hậu cảnh tranh điểm nhấn với chủ thể; ảnh AI nhìn rối dù có nội dung đúng.
- Sửa/kiểm: art direction bố cục, ánh sáng, depth of field/selective focus có chủ đích; đừng làm nhòe phần quan trọng trong ảnh kỹ thuật/sản phẩm. So sánh thumbnail thật, không chỉ 100% desktop.
- Nguồn: Justin Marx trong [Google Design: The Next Interface](https://design.google/library/the-next-interface-gemini) trực tiếp minh họa trước/sau ếch giữa rừng, chuyển từ nét đồng đều sang tập trung vào đối tượng. Đây là nghiên cứu prototype nội bộ, không phải tính năng đã phát hành hoặc benchmark người dùng.

### V20. Misleading visual realism / fidelity mismatch (nhãn tổng hợp)
- Dấu hiệu: ảnh mô phỏng/cắt lớp trông như ảnh chứng cứ hoặc dữ liệu y tế/kỹ thuật chính xác tuyệt đối, người xem ngộ nhận nó là sự thật dù nội dung chỉ minh hoạ.
- Sửa/kiểm: mức hiện thực phải phù hợp độ chính xác của dữ liệu, dùng sơ đồ/diorama và ghi rõ minh hoạ khi cần; ảnh thật nếu nhiệm vụ cần bằng chứng hoặc ngoại hình chính xác.
- Nguồn: cùng [Google: The Next Interface](https://design.google/library/the-next-interface-gemini) trực tiếp giải thích photorealism kỳ vọng accuracy và chọn diorama; nguồn chỉ nói prototype này, chúng tôi suy rộng có điều kiện cho web.

### V21. Context-blind style literalism (nhãn tổng hợp)
- Dấu hiệu: prompt yêu cầu một phong cách rồi mô hình áp literal ở mọi cảnh, ví dụ lịch sử hiện nhà cổ thành phế tích hiện đại, hoặc ánh chiều tà trong vũ trụ.
- Sửa/kiểm: style contract nêu ngoại lệ ngữ cảnh và tính đúng của hình, stress-test tình huống/doanh mục khác nhau; không đánh đổi tính xác thực để giữ mood.
- Nguồn: [Google: The Next Interface](https://design.google/library/the-next-interface-gemini) trực tiếp mô tả ví dụ Parthenon và lighting rules following each environment; không phải thống kê lỗi phổ quát.

## D. Nhóm thị giác và màu cảm nhận (V22–V25)

### V22. Ambiguous proximity / false grouping
- Dấu hiệu: nhãn nằm cách đều ô nhập trên và dưới, byline/giá nằm sát mặt hàng không phải của nó; spacing đẹp trên lưới nhưng quan hệ dữ liệu hiểu sai (không chỉ spacing inconsistency).
- Sửa/kiểm: khoảng cách trong nhóm nhỏ hơn giữa nhóm; nếu không thể thay đổi khoảng, dùng common region có ý nghĩa. Che chữ trong screenshot để đánh giá grouping rồi kiểm bằng một nhiệm vụ đọc/đối chiếu.
- Nguồn: NN/g [Gestalt proximity](https://www.nngroup.com/articles/gestalt-proximity/) và [Common Region](https://www.nngroup.com/articles/common-region/) minh hoạ label–field và recipe/byline; ví dụ test là phương pháp áp dụng suy ra.

### V24. Equiluminant color vibration
- Dấu hiệu: hai màu rất bão hòa, tông đối nhau nhưng độ sáng gần bằng đặt sát cạnh tạo cảm giác biên rung/chói dù không có animation; đây có thể xảy ra với chỉ 2 màu, không phải nhiều màu.
- Sửa/kiểm: chỉnh lightness, chroma của một màu hoặc thêm lớp trung gian vừa đủ; xem màu trong ngữ cảnh cạnh nhau thay vì swatch tách rời, kiểm tương phản thực nếu là text/control.
- Nguồn: Ruxandra Duru (làm việc với Google designers), [Rethinking Color Theory](https://design.google/library/color-theory-ruxandra-duru) trực tiếp mô tả vibration; nhận xét thẩm mỹ của practitioner, không phải thử nghiệm đại diện.

### V25. Gradient interpolation artifacts (nhãn tổng hợp)
- Dấu hiệu: hai màu đầu/cuối gradient đẹp nhưng giữa bị xám bẩn, chuyển hue bất ngờ, điểm quá sáng hoặc dead zone không chủ ý; khác với phản đối gradient trang trí.
- Sửa/kiểm: nếu gradient cần thiết, xem cả dải ở nền/kích thước thật, chọn không gian màu/interpolation phù hợp và fallback, thêm stop hợp lý khi cần; OKLab/OKLCH hữu ích nhưng không bảo đảm WCAG, vẫn kiểm text ở điểm bất lợi.
- Nguồn: [Chrome for Developers: Access more colors and new spaces](https://developer.chrome.com/docs/css-ui/access-colors-spaces) trực tiếp trình bày so sánh interpolation, hue shift, hot spots và không gian màu.

## Đối chiếu trùng chéo

- V03 hợp nhất phép thử kỹ thuật F03: kiểm tra CLS khi font fallback đổi sang webfont; [web.dev Optimize CLS](https://web.dev/articles/optimize-cls).
- V04 gồm S01: thử headline dài/ngắn ở nhiều viewport; [Impeccable](https://impeccable.style/slop/).
- V17 gồm F08 và S08: thử art-directed picture, object-fit/position, mask và focal point trên nhiều aspect ratio; [web.dev hình ảnh](https://web.dev/learn/images/prescriptive/), [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-fit).
- V22 gồm S02: khoảng cách giữa nhóm lớn hơn khoảng cách bên trong nhóm; xem heading có bị gắn vào khối trước không. [Impeccable](https://impeccable.style/slop/).
- V23 gộp vào I13, không tính riêng.

## Kết quả hai lượt tìm kiếm

Lượt 1: Apple WWDC typography, icons; Google brand/art direction; Chrome/web.dev và W3C text/images. Lượt 2: Google DeepMind thực hành art direction cho AI; YouTube Sans; Apple concentric shapes; Emil motion; W3C và NN/g grouping; lý thuyết màu thực hành Google/Chrome. Lượt 2 đã chuyển từ nhãn bao quát (spacing/color/typography/imagery) sang cơ chế kiểm tra cụ thể. Tìm được 25 ứng viên có nguồn; V23 False-end effect gộp với I13 Illusion of Completeness; giữ 24 kiểm tra khác biệt; các kết quả thêm chủ yếu lặp lại hierarchy, spacing, card và màu. Không tuyên bố danh sách đã bao quát mọi lỗi, hay các mục là tiêu chí chứng minh mỹ thuật/AI. Các nguồn được đối chiếu bằng nội dung bài và ví dụ mô tả; không tự tuyên bố kiểm tra ảnh trực tiếp/chấm điểm thị hiếu.

Top 5 mới đáng đưa vào skill: V01 optical size, V11 concentric corners, V19 uniform sharpness, V22 ambiguous proximity, V24 color vibration. V19–V21 cực đáng chú ý vì có ảnh trước/sau và lỗi AI thực được nhà thiết kế Google DeepMind ghi nhận.

---
