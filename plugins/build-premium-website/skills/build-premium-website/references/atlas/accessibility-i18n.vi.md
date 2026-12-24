# 04. Accessibility, bản địa hóa, đa thiết bị (25 điểm mới)

Ngày kiểm tra nguồn: 24/12/2026. Đây là các lỗi vi mô thường không lộ trong một ảnh chụp giao diện đẹp, không phải phép kiểm tra xác định giao diện do AI làm. Những thuật ngữ tiếng Anh dưới đây là nhãn chẩn đoán/từ khóa để prompt, không mặc nhiên là nguyên văn của W3C hay Apple. Mức A/AA ghi theo WCAG 2.2 khi lỗi rơi đúng phạm vi của tiêu chí; trang hướng dẫn "Understanding" giải thích tiêu chí chứ bản thân không phải quy phạm. APG, HIG, CSS và tài liệu i18n là hướng dẫn kỹ thuật/thực hành, không tự động là một chứng nhận WCAG. Không cấm component hoặc phong cách chỉ vì có nguy cơ.

## Tương tác và các trạng thái không nhìn thấy

### A01. Voice-label Mismatch (tên dành cho trợ năng không khớp tên nhìn thấy)
- **Dấu hiệu:** nút hiển thị “Lưu” nhưng điều khiển bằng giọng nói “Lưu” không kích hoạt, trình đọc màn hình đọc ra tên khác; AI gắn aria-label tiếng Anh lên nút tiếng Việt.
- **Prompt/sửa:** “Tên trợ năng phải chứa chữ thực tế trên nút; khi khả thi dùng chính nhãn nhìn thấy, không ghi đè bằng một tên vô hình khác.” Nếu cần bổ sung ngữ cảnh, vẫn giữ nhãn ở đầu tên. Tiêu chí chỉ áp dụng cho điều khiển có nhãn chữ nhìn thấy.
- **Yêu cầu:** WCAG 2.2 2.5.3 A, [Label in Name](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html).

### A02. Silent Status Update (cập nhật trạng thái âm thầm)
- **Dấu hiệu:** tải/lọc xong, “0 kết quả”, “đã lưu”, toast xuất hiện nhưng người dùng trình đọc màn hình không nhận được thông báo; họ phải dò lại cả trang.
- **Prompt/sửa:** “Thông báo kết quả/trạng thái tải, thành công, lỗi tại chỗ phải được công bố cho công nghệ trợ năng mà không tự chuyển focus.” Sử dụng live region phù hợp; không công bố liên tục mọi con số. Điều hướng thật sự chuyển ngữ cảnh và danh sách kết quả tự thân không phải cùng đối tượng của tiêu chí này.
- **Yêu cầu:** WCAG 2.2 4.1.3 AA, [Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).

### A03. Hover-popup Trap (tooltip/menu nổi không thể đọc hoặc đóng)
- **Dấu hiệu:** rê chuột xuống nội dung tooltip thì nó tắt, tooltip che dữ kiện phía dưới, không thể đóng mà giữ focus; người dùng phóng to màn hình dễ gặp lỗi này.
- **Prompt/sửa:** “Nội dung thêm hiện do hover/focus phải cho rê chuột vào, tồn tại đủ lâu và có cách đóng không cần di chuột khỏi trigger.” Ngoại lệ dismissible có lỗi nhập liệu hoặc nội dung không che/thay thế dữ liệu khác; tooltip do trình duyệt tự vẽ cũng là ngoại lệ.
- **Yêu cầu:** WCAG 2.2 1.4.13 AA, [Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html).

### A04. Drag-only Control (chỉ thao tác được khi kéo)
- **Dấu hiệu:** kanban chỉ có kéo thẻ; người đau khớp, dùng eye-gaze hoặc không giữ chuột chính xác không thể chuyển trạng thái.
- **Prompt/sửa:** “Mọi tác vụ kéo do web tự triển khai cần có cách làm bằng một điểm chạm, không kéo: menu chuyển tới, chọn và bấm đích, nhập giá trị.” Hỗ trợ bàn phím vẫn cần, không thay cho lựa chọn một điểm; ngoại lệ kéo thiết yếu hoặc do trình duyệt cung cấp mà tác giả không tùy biến.
- **Yêu cầu:** WCAG 2.2 2.5.7 AA, [Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements).

### A05. Gesture-only Navigation (buộc dùng cử chỉ phức tạp)
- **Dấu hiệu:** carousel chỉ chuyển bằng swipe đúng hướng, zoom phải pinch hai ngón.
- **Prompt/sửa:** “Thêm nút chuyển trước/sau, nút +/- thay thế những cử chỉ đa điểm hoặc đi theo quỹ đạo cụ thể.” Ngoại lệ khi gesture là bản chất thiết yếu của nhiệm vụ. Khác A04: ở đây hệ thống nhận dạng quỹ đạo hoặc nhiều điểm, không chỉ giữ và kéo.
- **Yêu cầu:** WCAG 2.2 2.5.1 A, [Pointer Gestures](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html).

### A06. Pointer-down Execution (thực thi ngay lúc nhấn xuống)
- **Dấu hiệu:** chạm nhầm vào nút xóa là xóa ngay khi ngón tay còn đặt trên màn hình, không có cơ hội rút tay ra hoặc hủy.
- **Prompt/sửa:** “Ưu tiên phát sinh hành động khi người dùng nhả chuột/ngón tay, hỗ trợ hủy hoặc hoàn tác theo WCAG.” Ngoại lệ sự kiện nhấn xuống thiết yếu (ví dụ mô phỏng phím nhạc cụ).
- **Yêu cầu:** WCAG 2.2 2.5.2 A, [Pointer Cancellation](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html).

### A07. Single-key Shortcut Hijack (phím tắt ăn mất chữ đang nhập)
- **Dấu hiệu:** lệnh toàn trang bật bởi một chữ, chẳng hạn nhấn “s” vô tình lưu, điều khiển giọng nói có thể kích hoạt lệnh trong lời nói.
- **Prompt/sửa:** “Phím tắt chỉ dùng ký tự phải tắt được, đổi thành tổ hợp có phím bổ trợ, hoặc chỉ có hiệu lực khi widget mục tiêu có focus.”
- **Yêu cầu:** WCAG 2.2 2.1.4 A, [Character Key Shortcuts](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html).

### A08. Unexpected Context on Input (đổi ngữ cảnh ngoài dự kiến)
- **Dấu hiệu:** chọn giá trị dropdown hoặc tick checkbox lập tức chuyển trang, mở cửa sổ hoặc chuyển focus, không có báo trước.
- **Prompt/sửa:** “Thay đổi input không tự làm đổi ngữ cảnh trừ đã báo trước; dùng nút Áp dụng nếu cần.” Cập nhật kết quả tại chỗ khi không đổi ngữ cảnh có thể hợp lệ.
- **Yêu cầu:** WCAG 2.2 3.2.2 A, [On Input](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html).

### A09. Serialized Reading-order Mismatch (thứ tự nhìn khác thứ tự đọc thật)
- **Dấu hiệu:** CSS order/flex/grid đặt khối đẹp trên desktop, nhưng khi đọc bằng screen reader hoặc bàn phím, tên sản phẩm/đơn giá/đơn vị bị tách sai quan hệ.
- **Prompt/sửa:** “Đặt HTML theo trình tự đọc có ý nghĩa, cập nhật cả focus order khi thay bố cục. Kiểm thử Tab và trình đọc màn hình ở desktop/mobile.” Không bắt buộc DOM giống từng tọa độ pixel nếu thứ tự thao tác vẫn hợp lý và nội dung không đổi nghĩa.
- **Yêu cầu:** WCAG 2.2 1.3.2/2.4.3 A, [Meaningful Sequence](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html) và [Focus Order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html).

### A10. Composite-widget Keyboard Contract Drift (widget tự vẽ nhưng phím sai quy ước)
- **Dấu hiệu:** tab ngang nuốt phím lên/xuống làm không cuộn được; combobox tự viết chiếm phím chỉnh văn bản; chuyển qua từng tab có tải chậm lại tự kích hoạt mọi bảng.
- **Prompt/sửa:** “Dùng native controls nếu đủ; với widget tự vẽ phải tuân keyboard contract đúng pattern, không phá key text editing, nên để tab kích hoạt thủ công khi panel có độ trễ đáng kể.” APG còn cho phép nhiều biến thể tùy widget, không áp dụng phím mũi tên đại trà cho mọi nhóm nút.
- **Hướng dẫn kỹ thuật:** WAI-ARIA APG [Tabs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) và [Combobox Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/). APG mô tả mẫu, không phải một SC độc lập.

### A11. False Modal Semantics (hộp thoại khai báo modal nhưng không thật sự modal)
- **Dấu hiệu:** modal đẹp như thật nhưng phím Tab đi xuyên ra nền, trình đọc màn hình bị giới hạn bất đồng với hành vi thật, hộp thoại dài mở ra ở nút cuối và cuộn mất đầu.
- **Prompt/sửa:** “Modal phải đồng nhất giữa giao diện và cây trợ năng: nền inert, Tab giữ trong cửa sổ, nút đóng rõ, focus vào vị trí phù hợp và trả lại nơi hợp lý sau đóng.” Với nội dung dài có thể focus tiêu đề/văn bản đầu bằng tabindex=-1; nếu trigger đã biến mất, focus chuyển tới bước logic tiếp theo.
- **Hướng dẫn kỹ thuật:** WAI-ARIA APG [Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

## Đọc, zoom và đáp ứng

### A12. Zoom-disabled / Text Resize Clipping (chặn phóng chữ)
- **Dấu hiệu:** tăng kích thước chữ 200% làm nút cắt chữ, mất nhãn hoặc chức năng không dùng được.
- **Prompt/sửa:** “Không khóa zoom, thiết kế vùng chữ có thể co giãn, thử resize chữ 200% và kiểm tra cả nhãn, modal, thanh công cụ.” Tiêu chí này loại trừ captions và ảnh chứa chữ; chúng vẫn có thể thuộc tiêu chí khác.
- **Yêu cầu:** WCAG 2.2 1.4.4 AA, [Resize Text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html).

### A13. Text-spacing Fragility (vỡ layout khi người dùng tự tăng khoảng chữ/dòng)
- **Dấu hiệu:** card nguyên mẫu đẹp khi dùng line-height chặt, nhưng người dùng áp style hỗ trợ đọc thì chữ bị đè, cắt, nút mất.
- **Prompt/sửa:** “Thử override đồng thời line-height 1.5, khoảng sau đoạn 2em, letter-spacing .12em, word-spacing .16em mà không mất nội dung/chức năng.” Không bắt phải dùng các thông số này làm thiết kế mặc định; một số văn tự không dùng một vài đặc tính có ngoại lệ tương ứng.
- **Yêu cầu:** WCAG 2.2 1.4.12 AA, [Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html).

### A14. Orientation Lock (cấm xoay màn hình không cần thiết)
- **Dấu hiệu:** thông báo “hãy xoay thiết bị” chặn sử dụng tablet/điện thoại khi ứng dụng không có lý do nghiệp vụ.
- **Prompt/sửa:** “Hỗ trợ cả dọc/ngang, không ép xoay thiết bị; đổi bố cục theo cửa sổ.” Ngoại lệ khi hướng màn hình thiết yếu, ví dụ một số trò chơi, nhạc cụ, tài liệu chuyên biệt.
- **Yêu cầu:** WCAG 2.2 1.3.4 AA, [Orientation](https://www.w3.org/WAI/WCAG22/Understanding/orientation.html).

## Form và đăng nhập

### A15. Autofill-blind Personal Form (form thông tin cá nhân không nói được nghĩa cho browser)
- **Dấu hiệu:** trường địa chỉ, email, tên tự dựng đẹp nhưng browser/công nghệ hỗ trợ không biết mục đích để điền/đọc chính xác.
- **Prompt/sửa:** “Các input thu thông tin cá nhân thuộc danh mục SC phải có type/autocomplete có nghĩa, label nhìn thấy; thử autofill thực tế.” Yêu cầu xác định mục đích, không bắt một cách cài đặt duy nhất hoặc áp cho mọi custom nghiệp vụ.
- **Yêu cầu:** WCAG 2.2 1.3.5 AA, [Identify Input Purpose](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html).

### A16. Memory-only Authentication (đăng nhập buộc nhớ và chép tay)
- **Dấu hiệu:** trang chặn dán mã OTP, không hỗ trợ password manager, buộc nhớ/chép lại thông tin không có hỗ trợ.
- **Prompt/sửa:** “Cho dùng password manager, copy/paste hoặc phương án đăng nhập không đòi ghi nhớ và giải câu đố nhận thức.” SC AA có các ngoại lệ và cơ chế như nhận dạng vật thể/nội dung cá nhân, xem điều kiện chi tiết; áp dụng quy trình xác thực tài khoản hiện có.
- **Yêu cầu:** WCAG 2.2 3.3.8 AA, [Accessible Authentication (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html).

### A17. Redundant Entry (bắt nhập lại dữ kiện trong cùng một quy trình)
- **Dấu hiệu:** nhập tên, địa chỉ ở bước đầu, sang bước sau lại ép gõ lại đúng dữ kiện; dễ sai và mệt.
- **Prompt/sửa:** “Tự điền hoặc cho chọn dữ liệu đã cung cấp trong cùng quy trình (ví dụ địa chỉ giao hàng = thanh toán).” Ngoại lệ nhập lại thiết yếu, an ninh, dữ liệu không còn hiệu lực; không phải lưu mãi giữa các phiên.
- **Yêu cầu:** WCAG 2.2 3.3.7 A, [Redundant Entry](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html).

## Chế độ màu, ngôn ngữ, địa phương

### A18. Forced-colors Disappearance (nút/viền biến mất ở High Contrast Mode)
- **Dấu hiệu:** trên Windows High Contrast, control chỉ dùng box-shadow để tạo viền hoặc CSS gradient để thể hiện trạng thái trở thành khối không thể phân biệt.
- **Prompt/sửa:** “Kiểm tra forced-colors: dùng viền/outline và system colors khi cần để giữ nhận diện của nút; không phụ thuộc shadow, gradient. Không vô hiệu hóa chế độ màu hệ thống toàn trang.” Một ảnh bắt buộc giữ màu có thể là ngoại lệ triển khai riêng.
- **Cơ chế CSS + thực hành:** W3C [CSS Color Adjustment §3 Forced Color Palettes](https://www.w3.org/TR/css-color-adjust-1/#forced-colors-mode). Trong chế độ này, UA bỏ box-shadow, text-shadow, một số background-image. Đây là ứng dụng chẩn đoán của nhóm nghiên cứu, không phải một SC WCAG có tên riêng.

### A19. Native Control Theme Mismatch (đổi màu app nhưng quên nút native)
- **Dấu hiệu:** dark mode vẫn dùng lịch/chọn ngày, scrollbar, native checkbox màu trắng chói, hoặc chữ nhập màu tối trên nền native tối.
- **Prompt/sửa:** “Với các theme đã hỗ trợ, khai báo color-scheme phù hợp và thử cả input, scrollbar, native picker, iframe, dialog trong light/dark; không chỉ đổi CSS background.” Browser/OS có thể render khác nhau, do đó không đoán từ CSS; CSS Color Adjustment không bắt mọi web phải có dark mode.
- **Thực hành kỹ thuật:** W3C [CSS Color Adjustment §2.1 Color Scheme](https://www.w3.org/TR/css-color-adjust-1/#color-scheme-prop), Apple [Dark Mode HIG](https://developer.apple.com/design/human-interface-guidelines/dark-mode) (hướng dẫn nền tảng Apple, không gán thành quy phạm web).

### A20. Wrong Content Language Metadata (trang tiếng Việt khai báo ngôn ngữ sai)
- **Dấu hiệu:** trình đọc màn hình phát âm tiếng Việt theo luật tiếng Anh, từ bên ngoài ngôn ngữ chính không được đọc đúng; font/lựa chọn line-breaking có thể sai.
- **Prompt/sửa:** “Đặt lang đúng cho toàn trang, đánh dấu các đoạn chuyển ngôn ngữ; lưu ngôn ngữ khi hiển thị dữ liệu động nếu biết.” SC 3.1.2 có ngoại lệ tên riêng, thuật ngữ chuyên ngành, từ không xác định được ngôn ngữ hoặc đã phổ biến trong ngôn ngữ xung quanh.
- **Yêu cầu:** WCAG 2.2 3.1.1 A/3.1.2 AA, [Language of Page](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html), [Language of Parts](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html).

### A21. Physical-direction Hardcoding (gắn trái/phải cứng, không có RTL)
- **Dấu hiệu:** chuyển Arabic/Hebrew, bố cục vẫn dồn menu/margin/icon về trái như tiếng Anh; chỉnh tay text-align không sửa được hướng đọc.
- **Prompt/sửa:** “Khi sản phẩm hỗ trợ ngôn ngữ RTL, đặt dir theo tài liệu và dùng thuộc tính CSS logic start/end, inline/block, tránh gắn trái/phải cứng. Mirror điều hướng cần đổi hướng, không mirror mọi hình/số liệu một cách máy móc.”
- **Hướng dẫn i18n:** W3C [Structural markup and RTL text](https://www.w3.org/International/questions/qa-html-dir.en) và [About W3C Internationalization](https://www.w3.org/International/i18n-drafts/nav/about).

### A22. BiDi Isolation Failure (chuỗi trộn hướng làm đảo số và dấu câu)
- **Dấu hiệu:** tên khách tiếng Ả Rập cùng mã đơn tiếng Anh/số tiền, dấu ngoặc hoặc số bị đổi vị trí; toàn bộ line nhìn không đúng.
- **Prompt/sửa:** “Với chuỗi hướng chưa biết (tên do người dùng nhập, tiêu đề, nội dung động), dùng bdi hoặc dir=auto tại vùng phù hợp, không đảo ký tự thủ công. Thử chuỗi trộn RTL/LTR/số, dấu.” Đây là lỗi riêng, khác với cả khung RTL ở A21.
- **Hướng dẫn i18n:** W3C [Authoring HTML: Handling Right-to-left Scripts](https://www.w3.org/International/docs/bp-html-bidi/).

### A23. Translation-expansion Clipping (cố định ô theo độ dài tiếng Anh)
- **Dấu hiệu:** nút vừa chữ English nhưng chữ Đức/Vietnamese đổi locale dài lên bị ellipsis mất nghĩa, thẻ đè nhau, danh sách sai độ cao.
- **Prompt/sửa:** “Cho chữ/chip/nút co giãn, wrap tự nhiên, test bản dịch thực và pseudo-localization dài hơn, bố trí lại khi không đủ chỗ; ellipsis chỉ khi vẫn có cách xem toàn bộ dữ kiện cần thiết.” Không có tỷ lệ tăng cố định áp dụng mọi ngôn ngữ.
- **Hướng dẫn i18n:** W3C [Text size in translation](https://www.w3.org/International/articles/article-text-size.en.html), [Authoring web pages](https://www.w3.org/International/techniques/authoring-html).

### A24. Sentence-fragment Localization (ghép câu dịch từ mảnh chữ cố định)
- **Dấu hiệu:** UI nối từng từ kiểu “Đã chọn” + “3” + “sản phẩm” theo cấu trúc Anh; sang ngôn ngữ khác thứ tự sai, số ít/số nhiều hoặc ngữ pháp không đúng.
- **Prompt/sửa:** “Dùng thông điệp hoàn chỉnh có tham số named variables; cho translator sắp xếp lại và xử lý số nhiều, đừng ghép từng mảnh phụ thuộc ngữ cảnh.” Các cụm độc lập dùng cùng ngữ nghĩa có thể tái sử dụng.
- **Hướng dẫn i18n:** W3C [Internationalization Quick Tips](https://www.w3.org/International/quicktips/).

### A25. Western-name Assumption (form ép họ/tên theo một văn hóa)
- **Dấu hiệu:** ép ai cũng nhập first name + last name bắt buộc, chỉ nhận Latin/không dấu, tên dài hoặc chỉ một tên không đăng ký được. Tiếng Việt và nhiều văn hóa khác có thứ tự tên khác nhau.
- **Prompt/sửa:** “Chọn trường tên theo mục đích nghiệp vụ, cho Unicode, tránh ép cấu trúc họ/tên toàn cầu. Khi phải tách vì pháp lý/ngữ cảnh địa phương, giải thích chính xác và dùng mẫu phù hợp từng thị trường.” Không suy diễn một cách tách tên đúng cho mọi người.
- **Hướng dẫn i18n:** W3C [Personal Names Around the World](https://www.w3.org/International/questions/qa-personal-names.en.html).

## Đối chiếu trùng chéo

A19 bao gồm F20: khai báo color-scheme và mở thực tế date-picker/select/scrollbar trên trình duyệt, không chỉ kiểm màu nền. [MDN color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme).

## Bão hòa tìm kiếm và giới hạn

- Vòng 1: sàng các tiêu chí WCAG 2.2 và WAI-ARIA APG cho form, input, hover, drag, status, thứ tự đọc (18 khái niệm khác biệt với 84 mục ban đầu). Vòng 2: đối chiếu CSS Color Adjustment, i18n W3C và Apple HIG, tìm thêm 7 cụm locale/mode; các kết quả tiếp theo phần lớn quay lại low contrast, color-only states, responsive, font glyph, focus chung vốn đã có ở danh mục cũ nên không đếm lại chúng.
- Không khẳng định đã liệt kê hết accessibility toàn bộ web hay rằng 25 mục này do AI tạo riêng. Các tiêu chí media, captions/transcripts, time limits, seizure prevention, công nghệ chuyên biệt và nhiều ngôn ngữ/văn tự cần tiếp tục tùy sản phẩm.
- 5 mục đáng ưu tiên cho Premium Web: A18 (forced colors), A13 (text-spacing), A23 (translation expansion), A01 (voice labels), A04 (drag-only), vì đều có biểu hiện/test cụ thể mà ảnh desktop đẹp dễ che giấu. Với RTL, A21/A22 nâng lên ưu tiên cao nếu là thị trường cần hỗ trợ.
- Không tự nhận WCAG-pass theo token, ảnh đẹp hoặc checklist: kiểm tra trạng thái thực, zoom/spacing, AT (screen reader/voice), thao tác thật bằng keyboard và pointer, các locale mà sản phẩm hỗ trợ.

---
