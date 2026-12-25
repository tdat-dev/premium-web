# Residual evidence shelf: RES-R01–RES-R23 (historical observations and targeted craft checks)
25/12/2026 · Bản ghi nghiên cứu từ phản hồi và ảnh demo lịch sử. Chỉ tra cứu qua [residual review](residual-review.md). ID RES-R tương ứng nhãn R của báo cáo gốc, không phải Atlas R.

## 1. Kết luận trước

Ba mẫu demo (đối soát, lập lịch du lịch và cửa hàng đồ dùng) có bố cục tương đối khác nhau, nhưng việc đó **không đồng nghĩa với hết AI slop**. Bản 1.15.3 đã được kiểm tra chức năng và ảnh desktop, reflow trong khung 390px. Reviewer gọi CLEAN BASELINE (nền sạch), không phải thiết kế xuất sắc. Sau phản hồi người dùng, nhãn này không đủ làm tiêu chuẩn thẩm mỹ.

Nghiên cứu mới tập trung vào **những dấu hiệu thị giác ở khoảng cách nhìn thật, ở cấp từng thành phần, và độ chân thực của hệ thiết kế**, thay vì tiếp tục cộng số tiêu chí để làm đẹp báo cáo. Các mục dưới đây gồm lỗi quan sát được trong ảnh/bản render trước và phép kiểm bổ sung có nguồn. Nhiều mục cụ thể hóa Atlas 389/60 visual checks hiện có; không tuyên bố đây đều là lỗi độc lập hoặc đều tồn tại ở demo.

## 2. Những lỗi thực sự thấy ở bản trước

| Mã | Dấu hiệu | Bằng chứng đã quan sát | Thay đổi đáng thử |
|---|---|---|---|
| RES-R01 | **Frame-in-frame / visual field-color overmass** | Demo đối soát tại desktop 1363×936: nền cobalt phủ từ khoảng y306 đến y852, bên trong là khung trắng/lavender riêng. Công cụ hữu ích vẫn trông như một hình minh họa sản phẩm được nhét vào hero. | Đặt hồ sơ vào cấu trúc thật của trang, thử nền trung tính liên tục và chỉ dùng màu ở chính trạng thái/cử chỉ cần nhấn. So cùng nội dung, không cấm xanh cobalt. |
| RES-R02 | **Subcomponent fingerprint convergence** | Ba ảnh mobile cùng lúc: Work Sans được dùng cho UI/body; các headline ngắn chấm câu, wordmark trái/menu phải, màu nhấn và nút tương đồng. Khác bố cục lớn nhưng vẫn nhìn như chung một bộ sinh. | Cắt vùng masthead/heading/control ở 100%, ẩn logo/màu để so. Tạo chữ và ngôn ngữ điều khiển riêng từ tính cách từng thương hiệu, giữ tương đồng có chủ đích ở thao tác quen. |
| RES-R03 | **Responsive crop intent drift** | Demo du lịch sau sửa desktop thấy mặt hồ nhiều hơn, nhưng mobile vẫn chủ yếu trời/cành cây và một dải nước hẹp. | Chọn vùng chủ thể chính; kiểm ảnh ở 390, 768, 1440 với crop riêng hoặc picture/srcset phù hợp. Không chỉ kiểm ảnh tải thành công. |
| RES-R04 | **Orphan-cell void / asymmetric gallery imbalance** | Demo cửa hàng: đèn featured kết thúc ở khoảng y850, cột phải tiếp tục với hàng thứ hai. Trống bên dưới đèn không tự nhiên có lý do mua hàng. | Nếu muốn spotlight, xác định chủ đích tuyển chọn và chủ thể; kiểm với 3/4/5/11 món và sort/filter, đồng bộ nhịp hàng, giữ tên/giá cạnh ảnh. |
| RES-R05 | **Image-resolution budget** | Ảnh đèn tại demo cửa hàng có naturalWidth 508, hiển thị khoảng 612×528 CSS px; tỷ lệ hiển thị so với naturalWidth khoảng 1,2× trước khi tính DPR. naturalWidth là kích thước CSS đã hiệu chỉnh mật độ, cần đọc currentSrc và metadata nguồn trước khi kết luận raw-pixel. | Dùng nguồn có độ phân giải phù hợp với vùng thực tế sau crop và DPR, xem chi tiết ở 100%; không dùng upscaling giả để thay thế nguồn. Chưa kết luận mọi ảnh bị nhòe. |
| RES-R06 | **Monetary notation texture** | Mobile demo du lịch ghi phí và đơn vị nhóm trên nhiều dòng trong các option nhỏ; Demo đối soát có số tiền thay đổi theo đối soát; Demo cửa hàng có nhiều độ dài giá khác nhau. | Kiểm cách nhóm số tiền và đơn vị, hỗ trợ dấu tiếng Việt, tabular numbers nếu thực sự so sánh cột, kiểm trước/sau thay đổi giá. Không ép monospace/nowrap mọi nơi. |

Nguồn chuyên môn: [Linear, 2026](https://linear.app/now/behind-the-latest-design-refresh); [Google YouTube Sans](https://design.google/library/youtube-sans-font); [Google Sans Flex](https://design.google/library/google-sans-flex-font); [Google Material Branding](https://design.google/library/staying-true-to-your-identity-material-branding); [Adobe: Negative Space](https://www.adobe.com/creativecloud/photography/discover/negative-space-photography.html); [web.dev responsive images](https://web.dev/articles/responsive-images); [Baymard resolution and zoom](https://baymard.com/research-articles/ensure-sufficient-image-resolution-and-zoom); [Baymard listing information](https://baymard.com/research-articles/product-listing-information); [H&Co Decimal](https://www.typography.com/fonts/decimal/how-to-use); [Google Spectral](https://design.google/library/spectral-new-screen-first-typeface).

## 3. Các dấu hiệu chi tiết thường bị bỏ sót khi agent chỉ kiểm cả trang

Mỗi mục: triệu chứng → phép kiểm thực tế → ngoại lệ. Không áp đồng loạt khi không liên quan.

| Mã | Thuật ngữ và triệu chứng | Cách kiểm và hướng xử lý |
|---|---|---|
| RES-R07 | **Font-leading ghost space**: box căn đúng nhưng phần mực chữ không cân quang học, khoảng trắng trên/dưới khác nhau. | Chụp vùng chữ sát ảnh/icon ở 100%, xem ink edge thay vì chỉ CSS box; kiểm NFC/NFD, line-height, baseline; text-box là tùy chọn có fallback và không cắt dấu. |
| RES-R08 | **Multiline icon anchor drift**: icon cảnh báo hoặc bullet lệch giữa khối 3 dòng thay vì gắn dòng đầu. | Thử câu ngắn/dài 1/3 dòng, nhìn điểm neo; khi icon dẫn người đọc, neo first-line; icon giữa khối vẫn hợp với mục đích khác. |
| RES-R09 | **Semantic-weight collapse**: cân bằng độ dài dòng headline/poster bằng co chữ làm từ phụ hoặc phủ định nặng hơn ý chính, dấu chạm dòng. | Thay 2–3 câu có độ dài khác, xem thứ tự đọc, trọng lượng và ngữ nghĩa. Không ép các dòng đều nhau. |
| RES-R10 | **Context-wrong chroma**: tokens hợp lệ nhưng popover, selected row hoặc panel đổi nền vẫn để màu chữ/border/disabled từ theme cũ, thành patchwork. | Contact sheet normal/hover/selected/selected-hover/focus/disabled trên light/dark/accent thực tế; dùng semantic token theo context, đảm bảo tương phản. |
| RES-R11 | **Conditional-style override seam**: component bình thường đẹp nhưng class ở caller ghi đè làm mất hover/focus/disabled hoặc nền theo môi trường. | So cùng một component ở từng màn hình/caller, cả tương tác; ưu tiên component contract, không bắt dùng StyleX. |
| RES-R12 | **Native-control theming seam**: select đóng đồng bộ nhưng khi mở, check/radio, highlight text, scrollbar có màu/geometry mặc định khác hẳn. | Mở picker thật trên môi trường mục tiêu, capture focus/selection. Chọn accent-color/color-scheme khi phù hợp; giữ semantics native, không xây picker riêng chỉ để đẹp. |
| RES-R13 | **Neutral interpolation chroma contamination**: neutral fade/hover bỗng ám hồng hoặc màu lạ ở giữa dù endpoints chuẩn. | Xem frame 0/25/50/75/100%, tình trạng compositing light/dark; Chrome có lỗi powerless hue được ghi nhận năm 2026; tùy trường hợp chọn interpolation khác, không cấm OKLCH. |
| RES-R14 | **Shadow–silhouette disagreement**: ảnh cutout có bóng vuông theo box; shape clip làm mất focus ring. | Dùng ảnh chụp tại native DPR trên nền sáng/tối, thử bàn phím. Chọn shape-aware drop-shadow khi cần và bảo toàn focus. |
| RES-R15 | **Browser-chrome / safe-area seam**: full-bleed đúng trong iframe nhưng toolbar, overscroll, notch, landscape hoặc keyboard hở mảng nền không ăn nhập. | Thử trên Safari/Chrome thật, cuộn đầu/cuối, đổi landscape, mở keyboard khi liên quan. Không gọi iframe là kiểm OS chrome. |
| RES-R16 | **Shared-edge double ink / topology mismatch**: hai border 1px ở cạnh chung thành nét 2px; các góc trong bo như hai card tách rời. | Kiểm segment/stepper/input-button ở nhiều trạng thái chọn/focus; dùng một cạnh chung và bán kính hợp logic, không xóa focus hoặc buộc mọi control dính nhau. |
| RES-R17 | **Transform-induced text rasterization seam**: heading/price scale animation gây chữ mờ hoặc antialiasing đổi khi settle. | So frame đứng và frame giữa ở DPR thật; tránh animate chữ nếu không cần, chỉ fix compositor sau khi đo, không áp will-change toàn trang. |

Nguồn:
- [Chrome precise text alignment, 18/07/2026](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/precise-text-alignment), [equal-width lines, 26/10/2026](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/equal-width-text-lines).
- [Invisible Details: Small details that add up](https://invisibledetails.com/preview/small-details-that-add-up).
- [Linear StyleX, 26/08/2026](https://linear.app/now/styling-linear-for-the-future-stylex).
- [Chrome browser UI theming](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/browser-ui-theming), [branded select](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/branded-select-styling), [visual effects](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/visual-effects), [element shape](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/element-shape).
- [WebKit Safari 15](https://webkit.org/blog/11989/new-webkit-features-in-safari-15/), [WebKit recent update](https://webkit.org/blog/18486/).
- [Tchibo strokes](https://design-system.tchibo.com/content/components/Stroke/overview), [GitLab border foundations](https://design.gitlab.com/product-foundations/border/), [Vercel design guidelines](https://vercel.com/design/guidelines).

Các mục RES-R07–17 chồng lấn với quy tắc typography/microcraft/states/V05–V25/VS34–36 hiện có, song tạo thêm failure fixture và cách kiểm ở vùng pixel cụ thể. Tài liệu trình duyệt và case study không phải bằng chứng các lỗi đó đặc trưng riêng AI.

## 4. Tính chân thực của thiết kế, nội dung và hình ảnh

| Mã | Chẩn đoán | Cách kiểm |
|---|---|---|
| RES-R18 | **Polish-as-authenticity substitute**: giao diện quá trơn nhưng không có dấu vết của vật liệu, nghề hoặc bối cảnh; thêm grain giả không cứu được. | Kiểm provenance và đặc tính từng ảnh, nguồn nhận diện của thương hiệu. Không giả handmade, không buộc texture vào ERP. |
| RES-R19 | **Arbitrary asymmetry / absent curation**: một sản phẩm hoặc ảnh to hơn chỉ để bố cục lạ, không có lý do editorial/mua hàng. | Hỏi vì sao món featured được chọn; đổi sort/category và số item, xem vẫn có logic. Không cấm layout lệch cân. |
| RES-R20 | **Brand-material detachment**: tên/mark có thể thay bằng tên khác mà toàn bộ trang vẫn hợp. | Thử đổi logo, tên, logo màu và bỏ texture; nhận diện vẫn phải có logic từ domain, sản phẩm, nội dung hoặc văn hóa đối tượng. Surface trung tính vẫn có thể đúng nếu nội dung mạnh. |
| RES-R21 | **Wrong expression budget**: quá nhiều trang sạch-trắng mà không có lý do, hoặc quá nhiều hiệu ứng làm lấn hàng hóa/tác phẩm chính. | Đặt khoảng biểu đạt ở đúng vị trí: gallery lấy ảnh làm biểu đạt; workspace lấy khả năng thao tác; marketing có thể đưa art direction nổi bật. Đo sự phù hợp theo brief, không quy định màu hoặc radius cố định. |
| RES-R22 | **Product visual continuity failure**: ảnh listing, detail, cận chất liệu, ảnh đặt cạnh nhau có thể mô tả đồ vật khác nhau. | Đối chiếu SKU, hình thể, màu, vân, chi tiết, tỷ lệ kích thước và bối cảnh; không dùng hình AI cho thông số chưa xác minh; mock phải được ghi rõ. Với demo cửa hàng chưa có bằng chứng lỗi hình thể cụ thể, đây là rủi ro cần test. |
| RES-R23 | **Decorative source substitution**: tài sản hình ảnh và motif giống chất liệu của một nghề nhưng không có sử dụng/ý nghĩa trong nghề đó. | So ảnh và motif với thực tế subject; lưu lý do lựa chọn và vai trò info/art direction. Không sao chép tài sản đối thủ. |

Nguồn: [Nielsen Norman Group - Handmade Designs 2026](https://www.nngroup.com/articles/handmade-designs/); [Hermès, Venture Beyond](https://www.leclubdesda.org/archive/campagne-digitale-venture-beyond-29501); [Work & Co - JW Anderson](https://work.co/news/jw-andersons-digital-redesign/); [Instrument - Deadstock Coffee](https://www.instrument.com/work/deadstock-coffee); [Pentagram - A2A](https://www.pentagram.com/work/a2a); [Baymard - In-scale images](https://baymard.com/research-articles/in-scale-product-images), [image roles](https://baymard.com/research-articles/secondary-hover-information), [return reduction, November 2026](https://baymard.com/blog/ux-tips-reduce-ecommerce-return-rates).

Nguồn bổ sung đặc biệt hữu ích:
- [Google Design – The Next Interface](https://design.google/library/the-next-interface-gemini): nhóm thiết kế Gemini kể cách xây specimen thử typography trực tiếp trên output thật, kiểm các cỡ, tracking, leading, trọng lượng; tinh chỉnh khoảng cách, icon và bo góc trên ứng dụng đang chạy. Đây là thực hành nghề, không phải benchmark anti-slop.
- [Baymard: AI Engagement, October 2026](https://baymard.com/research-articles/ai-engagement-quantitative-ux-insights-2026): khảo sát tháng 6 gồm 2.273 người mua trực tuyến Mỹ; 60% tự báo giảm confidence khi biết ảnh sản phẩm tạo bằng AI, gồm 17% không tự tin mua. Không suy ra doanh số, không áp thẳng cho Việt Nam. Giá trị là nhấn mạnh xuất xứ ảnh và độ chính xác, không làm giả nguồn.

Các ví dụ là công trình hoặc hướng dẫn thực tế của người làm nghề, không phải kết luận rằng style của hãng luôn tốt hơn, cũng không chứng minh từng thay đổi sẽ tăng chuyển đổi.

## 5. Vì sao 389 tiêu chí và 60 visual checks vẫn chưa đủ

- [DesignPref](https://arxiv.org/abs/2511.20513) (2025): 12.000 cặp UI, 20 designer; đồng thuận thấp (alpha 0,25). Không lấy đa số AI agent làm đại diện thị hiếu người xem; sở thích cá nhân có thể khác và cần kiểm riêng.
- [HCB](https://arxiv.org/abs/2606.30561) (06/2026): 15.000 đánh giá chuyên môn ở 5 lĩnh vực, 3 giai đoạn; phân biệt phần đúng kỹ thuật/hierarchy với bất đồng hợp lệ về art direction và mức chấp nhận rủi ro.
- [Central Tendency Bias](https://arxiv.org/abs/2607.09018) (2026): trong thí nghiệm với ảnh sinh, nhiều biến thể phân tán khiến người đánh giá có thể chọn phương án gần trung tâm hơn. Chưa chứng minh hiệu ứng đó giống hệt với web; lý do tốt để thử cặp phương án cùng brief thay vì showroom nhiều bản.
- [VisAWI](https://aupsy.uni-wuppertal.de/en/instrumente/visawi/): tách thẩm mỹ thành đơn giản, đa dạng, phối màu và mức độ chăm chút. Dùng các chiều để hỏi phản biện, không tự gọi điểm AI là thang đo đã được chuẩn hóa.
- [Miniukovich & Figl 2023](https://www.sciencedirect.com/science/article/pii/S107158192300112X): tính quen thuộc của category có liên quan thẩm mỹ/usability/trust; không biến tránh AI slop thành cấm mọi pattern phổ biến.
- [Reinecke & Gajos, CHI 2014](https://eecs.harvard.edu/~kgajos/papers/2014/reinecke14visual.shtml): mức màu/độ phức tạp ưa thích khác theo đối tượng. Không ngoại suy thẳng ra gu Việt Nam 2026.
- [Figma State of the Designer 2026](https://www.figma.com/blog/state-of-the-designer-2026/): khảo sát 906 designer; 91% tự báo AI cải thiện thiết kế; nhiều định nghĩa craft khác nhau. Vendor survey, tự báo cáo, không phải benchmark thẩm mỹ; AI không mặc định là lỗi.

- [Lavie & Tractinsky 2004](https://www.bgu.ac.il/en/researcher/noam-tractinsky/publications/327435009/): thẩm mỹ cổ điển (sạch, rõ, có trật tự) khác với thẩm mỹ biểu đạt (sáng tạo, nguyên bản, có cá tính). Dấu hiệu **classical-cleanliness overfit** xảy ra khi chỉ tối ưu chiều đầu.
- [Kim và cộng sự 2004](https://academic.oup.com/iwc/article-abstract/16/2/351/723978): ý đồ và cảm nhận thẩm mỹ có thể không khớp. Trước build ghi 2–3 tính từ cụ thể cùng đối cực; reviewer không thấy ý đồ, mô tả cảm nhận và chỉ pixel/copy dẫn tới kết luận. Sau đó đối chiếu, không biến thành thang điểm giả.
- [NN/g Logo placement](https://www.nngroup.com/articles/logo-placement-brand-recall/): đổi logo sang phải không tự động tạo cảm giác độc đáo hay thời thượng; giữ bố cục quen thuộc nếu hữu ích.

### Cách kiểm mới có giá trị hơn danh sách cấm

1. **Evidence sheet theo vùng:** ảnh render thực 100%, vùng được đánh dấu, lỗi quan sát, tác động, phản ví dụ và sửa nhỏ. Không chỉ ảnh thumbnail.
2. **Locked input counterfactual:** cùng brief, copy, assets, data, model, time budget và task; chỉ thay skill hoặc một quyết định art direction. So native cùng viewport/scroll/state.
3. **Component contact sheet:** masthead, heading, form, danh mục, bảng, menu, modal, card ở trạng thái và màn hình thực; nhìn fingerprint ở cấp chi tiết chứ không chỉ silhouette.
4. **Blind pairwise review:** trước tiên reviewer không biết version/ý đồ của builder. Ghi hai phần: defect có bằng chứng; taste direction và lý do. Không gộp thành một điểm, không dùng lint pass làm giấy chứng nhận đẹp.
5. **Task proof riêng:** người dùng làm được nhiệm vụ, dữ liệu đúng, keyboard, responsive, locale. Một thiết kế đẹp không bù được luồng lỗi, và luồng đúng không chứng minh đẹp.
6. **Acceptance giữ đúng ngôn ngữ:** ghi Clean baseline/Needs revision/Unverified và giới hạn. Chỉ đánh dấu chủ sở hữu chấp nhận khi chủ sở hữu thực sự xác nhận; không gọi AI reviewer là cộng đồng người thật.

## 6. Hướng áp dụng, nếu phù hợp

Ưu tiên RES-R01–05 thật sự hiện rõ trong bản trước, và RES-R07, RES-R10–12, RES-R16, RES-R18–22 có phép kiểm cụ thể. Một reference ngắn theo tình huống "rejected visual result / high-freedom redesign" là đủ. Thêm fixture đánh giá ảnh/role/state, không tăng số Atlas một cách hình thức, không kéo toàn bộ check vào sửa cục bộ. Hai brief mới độc lập (landing báo giá xưởng in và workspace điều phối sửa chữa) có thể dùng để kiểm chứng liệu skill chuyển giao được sang sản phẩm khác, thay vì thiết kế lại cùng ba mẫu để tự đẹp hơn.

**Giới hạn:** Đây là bản ghi chẩn đoán từ ảnh và nghiên cứu, không phải chứng nhận thẩm mỹ, báo cáo sản xuất hay kiểm thử cho build mới. Không suy ra mọi yếu tố đã được loại bỏ.
