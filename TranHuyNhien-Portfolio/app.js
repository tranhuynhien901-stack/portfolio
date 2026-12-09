/* =========================================================
   Trần Huy Nhiên — Interactive Portfolio
   app.js · ES6+, no dependencies
   Modules: Parallax · Fireflies · Reveal · Tilt · Reader · Audio · Letter
   ========================================================= */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------------------------------------------------------
     1. Project archive content
     --------------------------------------------------------- */
  const PROJECTS = [
    {
      id: 'finsplit',
      index: 'Tome I',
      title: 'HUB FinSplit',
      sub: 'Ứng dụng quản lý chi tiêu & chia tiền nhóm tích hợp VietQR — dự án học thuật dựa trên khảo sát 50+ sinh viên HUB.',
      meta: ['Vai trò: Product BA', 'Thời lượng: 8 tuần', 'Nhóm: 4 người', 'Công cụ: Figma · Draw.io · Notion · Google Forms'],
      blocks: [
        { h: '01', t: 'Problem Statement', p: [
          'Sinh viên sống xa nhà phải tự quản lý một khoản tiền nhỏ trong nhiều tuần. Khi đi ăn, đi chơi hay du lịch theo nhóm, họ chia sẻ chi phí liên tục nhưng không có nơi ghi chép chung. Kết quả là ba vấn đề lặp lại: không biết tiền đã đi đâu, không nhớ ai nợ ai, và rất ngại nhắc bạn chuyển khoản.',
          'Mình khảo sát <strong>52 sinh viên HUB</strong> qua Google Forms và phỏng vấn sâu 6 bạn. Con số nổi bật: <strong>78%</strong> không biết mình đã tiêu bao nhiêu trong tháng trước; <strong>64%</strong> từng phải nhắn tin nhắc nợ bạn; <strong>41%</strong> từng bỏ khoản nợ nhỏ vì thấy phiền; và <strong>86%</strong> đã dùng ứng dụng ngân hàng có VietQR.'
        ] },
        { quote: 'Sinh viên không thiếu công cụ ghi chép. Họ thiếu một nơi mà cả nhóm cùng nhìn thấy con số, và một cách chốt nợ chỉ với một lần quét mã.' },
        { p: [
          'Tuyên bố vấn đề: <strong>“Nhóm sinh viên từ 3–8 người cần một cách nhanh, minh bạch để ghi nhận chi phí chung và tất toán công nợ, nếu không họ sẽ tiếp tục mất thời gian đối chiếu thủ công và bỏ qua các khoản nợ nhỏ.”</strong>'
        ] },
        { ul: [
          '<b>Không có nguồn dữ liệu chung:</b> mỗi người ghi một nơi — ghi chú điện thoại, ảnh hóa đơn, hoặc không ghi gì.',
          '<b>Chuyển khoản phân mảnh:</b> một buổi ăn 6 người tạo ra tới 5 giao dịch riêng lẻ, mỗi giao dịch cần một thao tác nhắc và một thao tác xác nhận.',
          '<b>Áp lực xã hội:</b> sinh viên né việc đòi tiền bạn bè, nên nợ nhỏ tồn đọng tới cuối kỳ.',
          '<b>Quyết toán cuối chuyến đi:</b> mất 30–60 phút đối chiếu giấy tờ và tin nhắn để chốt một chuyến đi 3 ngày.'
        ] },

        { h: '02', t: 'User Persona & Journey', p: [
          'Mình chọn hai persona đại diện cho hai phía của cùng một giao dịch: người trả tiền trước và người giữ quỹ nhóm.'
        ] },
        { personas: [
          { name: 'Minh Anh', role: 'SV năm 2 · trọ', goal: 'Muốn biết mỗi tháng mình tiêu bao nhiêu cho ăn uống, đi lại, và còn lại bao nhiêu tới cuối tháng.', pain: 'Không có thói quen ghi chép. Hay quên các khoản nhỏ dưới 50.000đ.' },
          { name: 'Hải', role: 'Nhóm trưởng CLB · 5 người', goal: 'Muốn thu quỹ và chốt chi phí chuyến đi một lần, không phải nhắn từng người.', pain: 'Bị coi là “khó tính” khi nhắc tiền. Phải tự ứng trước 1–2 triệu.' }
        ] },
        { p: ['Hành trình hiện tại (as-is) của Hải trong một chuyến đi 3 ngày:'] },
        { flow: [
          { label: 'Bước 1', title: 'Ứng tiền', desc: 'Hải trả tiền xe và khách sạn bằng thẻ của mình.' },
          { label: 'Bước 2', title: 'Ghi tạm', desc: 'Chụp hóa đơn, nhắn vào nhóm chat “mình ứng 1.8tr nha”.' },
          { label: 'Bước 3', title: 'Chia miệng', desc: 'Cả nhóm tính nhẩm, người ăn ít vẫn chia đều.' },
          { label: 'Bước 4', title: 'Nhắc nợ', desc: 'Sau chuyến đi, nhắn riêng từng người 2–3 lần.' },
          { label: 'Bước 5', title: 'Chốt sổ', desc: 'Đối chiếu lại ảnh hóa đơn, có khoản bị bỏ sót.' }
        ] },
        { p: [
          'Điểm đau lớn nhất nằm ở bước 3 và 4: việc chia tiền và nhắc nợ là <strong>hai hành động xã hội</strong>, không chỉ là phép tính. Vì vậy giải pháp phải giảm số lần chuyển khoản, và phải để hệ thống thay người nói câu “bạn còn nợ 45.000đ”.'
        ] },

        { h: '03', t: 'Luồng Nghiệp Vụ & Mô Hình Dữ Liệu', p: [
          'Use Case Diagram có 3 tác nhân: <strong>Sinh viên</strong> (người dùng chính), <strong>Trưởng nhóm</strong> (quyền chốt sổ) và <strong>Cổng thanh toán VietQR</strong> (tác nhân phụ). Các use case chính: Tạo nhóm, Thêm chi phí, Chia chi phí, Xem số dư, Gợi ý tất toán, Tạo VietQR, Xác nhận thanh toán.'
        ] },
        { flow: [
          { label: '01', title: 'Tạo nhóm', desc: 'Mời thành viên bằng link, đặt tên nhóm và quỹ.' },
          { label: '02', title: 'Ghi chi phí', desc: 'Số tiền, người trả, người tham gia, ảnh hóa đơn.' },
          { label: '03', title: 'Chia tiền', desc: 'Đều, theo tỷ lệ, hoặc số tiền tùy chỉnh.' },
          { label: '04', title: 'Tính số dư', desc: 'Mỗi người có một con số net: dương = được nhận.' },
          { label: '05', title: 'Tối ưu công nợ', desc: 'Ghép cặp nợ để giảm số giao dịch.' },
          { label: '06', title: 'VietQR', desc: 'Sinh mã chuyển khoản đúng số tiền, đúng người.' },
          { label: '07', title: 'Xác nhận', desc: 'Người nhận xác nhận, nhóm thấy trạng thái đã tất toán.' }
        ] },
        { p: [
          '<strong>Thuật toán tối ưu công nợ (debt settlement):</strong> bước 1, tính số dư ròng của từng thành viên bằng tổng đã trả trừ tổng phần phải chịu; tổng các số dư luôn bằng 0. Bước 2, tách thành hai danh sách: người cần nhận (dương) và người cần trả (âm), sắp xếp giảm dần theo độ lớn. Bước 3, lặp: ghép người nợ nhiều nhất với người được nhận nhiều nhất, chuyển phần nhỏ hơn trong hai số dư, rồi cập nhật. Mỗi vòng loại bỏ ít nhất một người khỏi danh sách, nên số giao dịch tối đa là <strong>n − 1</strong> thay vì n(n−1)/2.'
        ] },
        { p: [
          'Ví dụ kiểm thử: 4 người, 6 khoản chi, số dư lần lượt +260k, +90k, −120k, −230k. Cách chia thủ công cần 5–6 giao dịch. Thuật toán cho kết quả 3 giao dịch: C→A 120k, D→A 140k, D→B 90k. Đây là kịch bản mình dùng trong buổi demo và trong tài liệu kiểm thử.'
        ] },
        { p: ['Mô hình dữ liệu quan hệ (ERD) ở mức logic:'] },
        { table: {
          head: ['Thực thể', 'Thuộc tính chính', 'Quan hệ'],
          rows: [
            ['User', 'user_id, name, phone, bank_code', '1–n với GroupMember, Expense'],
            ['Group', 'group_id, name, invite_code, created_by', '1–n với GroupMember, Expense'],
            ['GroupMember', 'group_id, user_id, role, joined_at', 'n–n User ↔ Group'],
            ['Expense', 'expense_id, group_id, payer_id, amount, split_type, paid_at', '1–n ExpenseShare'],
            ['ExpenseShare', 'expense_id, user_id, share_amount', 'n–1 Expense, n–1 User'],
            ['Settlement', 'settlement_id, group_id, from_user, to_user, amount, status', 'VietQR reference, trạng thái pending/confirmed'],
            ['Notification', 'notif_id, user_id, type, payload', 'Nhắc nợ, nhắc chốt sổ']
          ]
        } },
        { p: [
          'Ràng buộc dữ liệu quan trọng: tổng <em>ExpenseShare.share_amount</em> của một expense phải bằng <em>Expense.amount</em>; một settlement chỉ được đánh dấu confirmed bởi người nhận; chi phí đã nằm trong kỳ đã chốt thì chỉ được sửa bằng bút toán điều chỉnh, không xóa.'
        ] },

        { h: '04', t: 'Giải Pháp & Phạm Vi MVP', p: [
          'Mình viết PRD 14 trang, gồm mục tiêu, phạm vi, luồng người dùng, yêu cầu chức năng, yêu cầu phi chức năng, tiêu chí nghiệm thu và các trường hợp biên. Phạm vi MVP được chốt theo MoSCoW:'
        ] },
        { table: {
          head: ['Ưu tiên', 'Tính năng', 'Lý do'],
          rows: [
            ['Must', 'Tạo nhóm, mời bằng link', 'Không có nhóm thì không có giá trị'],
            ['Must', 'Ghi chi phí + chia đều / tùy chỉnh', 'Lõi của sản phẩm'],
            ['Must', 'Số dư ròng theo từng người', 'Minh bạch — giảm tranh cãi'],
            ['Must', 'Gợi ý tất toán tối ưu + VietQR', 'Giảm số lần chuyển khoản'],
            ['Should', 'Nhắc nợ tự động trong ứng dụng', 'Giải quyết rào cản xã hội'],
            ['Should', 'Danh mục chi tiêu + biểu đồ tháng', 'Giá trị quản lý cá nhân'],
            ['Could', 'Chia theo tỷ lệ % và theo món', 'Nhóm đi du lịch cần'],
            ['Won’t (MVP)', 'Đồng bộ tài khoản ngân hàng tự động', 'Cần API doanh nghiệp, ngoài phạm vi']
          ]
        } },
        { p: [
          'Luồng chính trên mobile: màn hình Nhóm hiển thị tổng chi và số dư của từng người; nút “+” mở form ghi chi phí trong 3 bước; tab Tất toán hiển thị danh sách giao dịch tối ưu kèm nút “Quét VietQR”. Mình vẽ 11 wireframe và một prototype tương tác có thể bấm trên Figma để kiểm tra luồng với 5 sinh viên.'
        ] },
        { p: ['Trường hợp biên đã đặc tả:'] },
        { ul: [
          'Một người rời nhóm khi còn nợ: chặn rời nhóm cho tới khi số dư bằng 0, hoặc chuyển nợ cho trưởng nhóm với xác nhận hai bên.',
          'Sửa chi phí sau khi có người đã chuyển tiền: tạo bút toán điều chỉnh, giữ lịch sử.',
          'Mất mạng khi tạo VietQR: lưu nháp cục bộ, hiển thị trạng thái “chờ kết nối”.',
          'Làm tròn số lẻ: phần dư 1–2 đồng được gán cho người trả tiền để tổng luôn khớp.'
        ] },

        { h: '05', t: 'Chỉ Số Kỳ Vọng & Cách Đo', p: [
          'Chỉ số Bắc Đẩu (North Star): <strong>số nhóm hoàn tất tất toán trong tháng</strong> — đo cả giá trị tạo ra lẫn độ bền của thói quen.'
        ] },
        { metrics: [
          { v: '55%', l: 'Activation', p: 'Nhóm mới có ≥1 chi phí trong 24 giờ đầu.' },
          { v: '40%', l: 'Giảm giao dịch', p: 'So với cách chia thủ công trên cùng dữ liệu.' },
          { v: '35%', l: 'D7 Retention', p: 'Người dùng quay lại sau 7 ngày.' },
          { v: '< 15s', l: 'Thời gian ghi', p: 'Từ mở app tới lưu một khoản chi.' },
          { v: '60%', l: 'Tỷ lệ tất toán', p: 'Nhóm chốt sổ trong vòng 14 ngày.' },
          { v: '4.3/5', l: 'CSAT', p: 'Khảo sát sau lần tất toán đầu tiên.' }
        ] },
        { p: [
          'Kế hoạch đo: mỗi sự kiện được đặt tên theo chuẩn <em>object_action</em> (expense_created, settlement_generated, settlement_confirmed). Bảng chỉ số được xem theo tuần trong 8 tuần thử nghiệm. Với đồ án học thuật, mình mô phỏng dữ liệu bằng một bảng tính để kiểm tra công thức và trình bày cách đo, thay vì tuyên bố số liệu thật.'
        ] },
        { tags: ['PRD', 'Use Case', 'Debt-settlement algorithm', 'ERD', 'Figma prototype', 'MoSCoW'] }
      ]
    },

    {
      id: 'oms',
      index: 'Tome II',
      title: 'LocalBrand Omnichannel OMS',
      sub: 'Hệ thống quản lý đơn hàng & tồn kho đa kênh cho một shop thời fashion local (HUB Store) — phân tích AS-IS → TO-BE bằng BPMN 2.0.',
      meta: ['Vai trò: Product BA', 'Thời lượng: 10 tuần', 'Nhóm: 5 người', 'Công cụ: BPMN.io · Draw.io · Figma · Jira'],
      blocks: [
        { h: '01', t: 'Problem Statement', p: [
          'Một local brand thời trang nhỏ thường bán trên ba kênh cùng lúc: Instagram, Shopee và cửa hàng offline. Quản lý đơn hàng bằng Excel và tin nhắn đủ dùng khi shop có 10 đơn/ngày, nhưng vỡ ngay khi lên 50 đơn/ngày.',
          'Mình phỏng vấn chủ shop, một nhân viên kho và hai khách quen (dữ liệu mô phỏng dựa trên tình huống thực tế của shop HUB Store). Ba con số đáng chú ý: <strong>15–20%</strong> SKU có tồn kho sai lệch so với thực tế; <strong>1/3</strong> đơn bị xử lý trễ hơn cam kết; và một yêu cầu đổi trả mất <strong>3–5 ngày</strong> để khép lại.'
        ] },
        { quote: 'Shop không thiếu đơn. Shop thiếu một con số tồn kho mà mọi kênh cùng tin.' },
        { p: [
          'Tuyên bố vấn đề: <strong>“Chủ shop cần một nguồn dữ liệu tồn kho duy nhất cho mọi kênh bán, để đơn hàng, đổi trả và khuyến mãi không tạo ra số liệu trái nhau, nếu không họ sẽ tiếp tục bán vượt tồn và mất khách vì xử lý chậm.”</strong>'
        ] },
        { ul: [
          '<b>Bán vượt tồn:</b> cùng một chiếc váy size M được bán trên Shopee và Instagram trong cùng buổi sáng vì hai nơi không đồng bộ.',
          '<b>Nhập tay lặp lại:</b> mỗi đơn phải nhập 2 lần — một lần vào Excel, một lần vào vận đơn.',
          '<b>Đổi trả thiếu luồng:</b> yêu cầu đổi trả nằm trong tin nhắn, không có trạng thái, không có hạn xử lý.',
          '<b>Báo cáo không đáng tin:</b> chủ shop không biết mã nào bán chạy thật vì doanh số nằm ở ba file khác nhau.'
        ] },

        { h: '02', t: 'User Persona & Journey', p: ['Ba persona, ba mức quyền và ba nhu cầu thông tin khác nhau.'] },
        { personas: [
          { name: 'Chị Lan', role: 'Chủ shop · 27 tuổi', goal: 'Xem doanh thu và tồn kho theo ngày, biết mẫu nào cần nhập thêm.', pain: 'Quyết định nhập hàng dựa trên cảm giác; phát hiện hết size khi khách đã thanh toán.' },
          { name: 'Tú', role: 'Nhân viên kho kiêm bán · 21 tuổi', goal: 'Đóng gói nhanh, không phải nhập lại dữ liệu.', pain: 'Excel bị khóa khi chị Lan đang sửa; đơn Shopee và Instagram chen nhau.' },
          { name: 'Khách mua', role: 'Khách quen · 22 tuổi', goal: 'Biết đơn đang ở đâu và đổi size nhanh.', pain: 'Nhắn tin hỏi, chờ trả lời, không rõ còn size hay không.' }
        ] },
        { p: ['Journey của một đơn hàng hiện tại (as-is):'] },
        { flow: [
          { label: '01', title: 'Khách đặt', desc: 'Nhắn Instagram hoặc đặt Shopee.' },
          { label: '02', title: 'Ghi Excel', desc: 'Tú chép tay vào file chung, hay quên kênh.' },
          { label: '03', title: 'Kiểm kho', desc: 'Ra kệ tìm hàng; đôi khi đã bán ở kênh khác.' },
          { label: '04', title: 'Đóng gói', desc: 'Tạo vận đơn trên web hãng vận chuyển.' },
          { label: '05', title: 'Cập nhật', desc: 'Sửa tồn kho nếu nhớ; thường quên.' },
          { label: '06', title: 'Đổi trả', desc: 'Xử lý qua chat, không có hạn và không có trạng thái.' }
        ] },

        { h: '03', t: 'Quy Trình TO-BE & ERD', p: [
          'Mình mô hình hóa quy trình bằng BPMN 2.0 với hai làn (pool) chính: <strong>Shop</strong> và <strong>Hệ thống OMS</strong>, kèm làn phụ cho <strong>Đơn vị vận chuyển</strong>. Sơ đồ AS-IS có 14 tác vụ và 5 điểm nghẽn; TO-BE còn 9 tác vụ thủ công và 6 tác vụ tự động.'
        ] },
        { p: ['Luồng TO-BE cho một đơn hàng đa kênh:'] },
        { flow: [
          { label: 'Bắt đầu', title: 'Đơn vào', desc: 'Webhook từ Shopee/Instagram hoặc tạo tay tại quầy.' },
          { label: 'Tự động', title: 'Giữ tồn', desc: 'Hệ thống giữ (reserve) tồn trong 15 phút khi đơn chờ xác nhận.' },
          { label: 'Gateway', title: 'Đủ tồn?', desc: 'Không đủ → báo hết hàng, gợi ý size thay thế.' },
          { label: 'Thủ công', title: 'Duyệt đơn', desc: 'Tú xác nhận, in phiếu, đóng gói.' },
          { label: 'Tự động', title: 'Trừ tồn', desc: 'Chỉ trừ khi đơn chuyển sang “Đã đóng gói”.' },
          { label: 'Tự động', title: 'Đồng bộ', desc: 'Tồn kho mới đẩy ngược lên mọi kênh bán.' },
          { label: 'Ngoại lệ', title: 'Đổi trả', desc: 'Tạo Return Request, hạn xử lý 24 giờ, nhập lại kho sau kiểm.' }
        ] },
        { p: [
          'Hai quyết định thiết kế quan trọng. Thứ nhất, <strong>tồn kho được giữ chỗ (reservation)</strong> chứ không trừ ngay, để tránh khóa hàng khi khách chưa thanh toán. Thứ hai, <strong>mọi thay đổi tồn kho đều là một giao dịch có lý do</strong> (nhập, bán, trả, điều chỉnh, hủy) — nhờ vậy có thể đối soát và tìm ra nguyên nhân lệch.'
        ] },
        { p: ['Mô hình dữ liệu quan hệ cho Sản phẩm – Biến thể – Đơn hàng – Khuyến mãi:'] },
        { table: {
          head: ['Thực thể', 'Thuộc tính chính', 'Quan hệ'],
          rows: [
            ['Product', 'product_id, name, category_id, base_price, status', '1–n Variant'],
            ['Variant', 'variant_id, product_id, size, color, sku, price', '1–n InventoryLevel, OrderItem'],
            ['Channel', 'channel_id, name (Shopee / IG / POS)', '1–n Order'],
            ['Order', 'order_id, channel_id, customer_id, status, total, created_at', '1–n OrderItem, 1–n ReturnRequest'],
            ['OrderItem', 'order_item_id, order_id, variant_id, qty, unit_price', 'n–1 Order, n–1 Variant'],
            ['Promotion', 'promo_id, code, type, value, start, end', 'n–n Variant qua PromotionVariant'],
            ['InventoryTxn', 'txn_id, variant_id, qty_delta, reason, ref_id, created_by', 'n–1 Variant'],
            ['ReturnRequest', 'return_id, order_id, reason, status, deadline', 'n–1 Order']
          ]
        } },
        { p: [
          'Quy tắc nghiệp vụ: tồn khả dụng = tổng nhập − đã bán − đang giữ − hàng đang đổi trả chờ kiểm. Một khuyến mãi không được áp dụng nếu giá sau giảm thấp hơn giá sàn của biến thể. Trạng thái đơn đi theo thứ tự cố định: <em>Chờ xác nhận → Đã xác nhận → Đang đóng gói → Đã giao vận → Hoàn tất</em>, kèm nhánh <em>Hủy</em> và <em>Đổi trả</em>.'
        ] },

        { h: '04', t: 'Giải Pháp & Phạm Vi MVP', p: [
          'MVP tập trung vào vòng lặp cốt lõi “đơn → tồn → đồng bộ”, không làm ERP. Bản đặc tả gồm 21 user stories, mỗi story có tiêu chí nghiệm thu dạng Given–When–Then và một kịch bản UAT tương ứng.'
        ] },
        { p: ['Ví dụ user story đã đặc tả:'] },
        { quote: 'Là nhân viên kho, tôi muốn hệ thống giữ tồn của một biến thể ngay khi đơn được tạo, để tôi không bán cùng một chiếc áo cho hai khách ở hai kênh khác nhau.' },
        { ul: [
          '<b>Given</b> biến thể còn tồn khả dụng 1, <b>When</b> một đơn mới cần 1 sản phẩm, <b>Then</b> tồn khả dụng còn 0 và mọi kênh nhận cập nhật trong 60 giây.',
          '<b>Given</b> đơn chờ xác nhận quá 15 phút, <b>When</b> hết hạn giữ tồn, <b>Then</b> hệ thống nhả tồn và gắn nhãn “Hết hạn xác nhận”.',
          '<b>Given</b> đơn đã đóng gói, <b>When</b> nhân viên hủy đơn, <b>Then</b> hệ thống tạo giao dịch nhập lại kho kèm lý do và người thao tác.'
        ] },
        { table: {
          head: ['Ưu tiên', 'Hạng mục', 'Ghi chú'],
          rows: [
            ['Must', 'Đồng bộ đơn từ Shopee + tạo đơn tại quầy', 'Instagram dùng link đặt hàng nội bộ'],
            ['Must', 'Tồn kho theo biến thể + giữ chỗ', 'Nền tảng chống bán vượt tồn'],
            ['Must', 'Đẩy tồn khả dụng lên kênh bán', 'Một nguồn dữ liệu duy nhất'],
            ['Must', 'Phiếu đóng gói + mã vận đơn', 'Giảm nhập tay'],
            ['Should', 'Luồng đổi trả có trạng thái và hạn 24h', 'Điểm đau số 3'],
            ['Should', 'Báo cáo doanh thu theo kênh và SKU', 'Ra quyết định nhập hàng'],
            ['Could', 'Khuyến mãi combo và mã giảm giá', 'Cần cho mùa sale'],
            ['Won’t (MVP)', 'Kế toán, hóa đơn điện tử, đa kho', 'Ngoài phạm vi đồ án']
          ]
        } },
        { p: [
          'Bộ UAT gồm 18 kịch bản, chia theo bốn nhóm: tạo và duyệt đơn, giữ và nhả tồn, đồng bộ đa kênh, đổi trả. Mỗi kịch bản ghi rõ dữ liệu đầu vào, kết quả mong đợi, kết quả thực tế và trạng thái Pass/Fail. Trong bản mô phỏng, 15/18 kịch bản pass; 3 lỗi được ghi thành bug ticket trên Jira với mức ưu tiên và bước tái hiện.'
        ] },

        { h: '05', t: 'Chỉ Số Kỳ Vọng', p: [
          'Mục tiêu của dự án không phải “có phần mềm”, mà là giảm sai lệch và rút ngắn thời gian xử lý. Vì vậy chỉ số được gắn với từng bước trong quy trình.'
        ] },
        { metrics: [
          { v: '98%', l: 'Độ chính xác tồn kho', p: 'Kiểm kê ngẫu nhiên 30 SKU mỗi tuần.' },
          { v: '< 4 phút', l: 'Xử lý một đơn', p: 'Từ lúc đơn vào tới khi in phiếu (hiện ~12 phút).' },
          { v: '< 2%', l: 'Tỷ lệ bán vượt tồn', p: 'Đơn phải hủy vì hết hàng thật.' },
          { v: '24 giờ', l: 'Chốt yêu cầu đổi trả', p: 'Từ 3–5 ngày xuống còn 1 ngày.' },
          { v: '90%', l: 'Đơn vào hệ thống', p: 'Tỷ lệ đơn không còn nhập tay ngoài hệ thống.' },
          { v: '−60%', l: 'Thao tác nhập tay', p: 'Đếm số lần nhập liệu mỗi đơn.' }
        ] },
        { p: [
          'Cách đo: xuất nhật ký trạng thái đơn theo tuần, so sánh thời gian trung vị giữa các bước; kiểm kê chọn mẫu để đo độ chính xác tồn; theo dõi số ticket hủy đơn do hết hàng. Bộ chỉ số này được đưa vào dashboard Notion để chủ shop xem mỗi sáng.'
        ] },
        { tags: ['BPMN 2.0', 'AS-IS / TO-BE', 'ERD', 'User Stories', 'Given–When–Then', 'UAT 18 cases', 'Jira'] }
      ]
    },

    {
      id: 'eduqueue',
      index: 'Tome III',
      title: 'EduQueue & Smart Study Space',
      sub: 'Nền tảng đặt chỗ thư viện và phòng học nhóm theo khung giờ, có check-in QR và tự động nhả chỗ.',
      meta: ['Vai trò: Product BA', 'Thời lượng: 7 tuần', 'Nhóm: 4 người', 'Công cụ: Figma · Miro · Notion'],
      blocks: [
        { h: '01', t: 'Problem Statement', p: [
          'Vào mùa thi, thư viện trường quá tải. Sinh viên đi 20 phút tới trường rồi quay về vì hết chỗ. Ngược lại, nhiều chỗ bị “giữ” bằng cặp sách hoặc đặt trước rồi không tới, khiến công suất thật thấp hơn công suất danh nghĩa.',
          'Mình quan sát 3 buổi tại thư viện và phỏng vấn 12 sinh viên cùng 2 thủ thư. Kết quả: <strong>68%</strong> từng tới thư viện mà không có chỗ; <strong>~30%</strong> chỗ đặt trước bị bỏ không; thủ thư mất <strong>30–45 phút mỗi ca</strong> để đi kiểm tra bàn trống và nhắc đồ để lại.'
        ] },
        { quote: 'Vấn đề không phải thiếu chỗ. Vấn đề là không ai biết chỗ nào đang trống, và chỗ đã giữ thì không ai nhả.' },
        { p: [
          'Tuyên bố vấn đề: <strong>“Sinh viên và thủ thư cần một nguồn thông tin thời gian thực về chỗ ngồi, cùng cơ chế giữ chỗ có trách nhiệm, nếu không thời gian tìm chỗ và tỷ lệ chỗ bị bỏ trống sẽ tiếp tục tăng vào mùa thi.”</strong>'
        ] },
        { ul: [
          '<b>Không có dữ liệu thời gian thực:</b> sinh viên chỉ biết tình trạng chỗ khi đã tới nơi.',
          '<b>Giữ chỗ vô hình:</b> cặp sách, áo khoác giữ bàn hàng giờ; không ai dám dọn.',
          '<b>Đặt chỗ qua tin nhắn:</b> phòng học nhóm được đặt qua nhóm chat, không có lịch chung, dễ trùng.',
          '<b>Không có chế tài:</b> người đặt rồi không tới không bị ảnh hưởng gì.'
        ] },

        { h: '02', t: 'User Persona & Journey', p: ['Hai phía của cùng một chỗ ngồi: người cần chỗ và người quản lý chỗ.'] },
        { personas: [
          { name: 'Vy', role: 'SV năm 3 · mùa thi', goal: 'Tìm một chỗ yên tĩnh trong 15 phút, biết trước khi rời nhà.', pain: 'Đi 20 phút rồi quay về; không dám hỏi người đang giữ bàn.' },
          { name: 'Cô Hạnh', role: 'Thủ thư · ca 6 giờ', goal: 'Giữ công suất chỗ cao và công bằng.', pain: 'Đi kiểm tra thủ công; tranh cãi với sinh viên về bàn bị giữ.' }
        ] },
        { p: ['User Journey Map của Vy (as-is):'] },
        { flow: [
          { label: '01', title: 'Chuẩn bị', desc: 'Mở nhóm chat hỏi “có ai ở thư viện không?” — không ai trả lời chắc chắn.' },
          { label: '02', title: 'Di chuyển', desc: 'Đi 20 phút, không biết còn chỗ hay không.' },
          { label: '03', title: 'Tìm chỗ', desc: 'Đi từng tầng, nhìn bàn có cặp sách.' },
          { label: '04', title: 'Học', desc: 'Ngồi được thì sợ bị đuổi vì bàn đã có người đặt.' },
          { label: '05', title: 'Rời đi', desc: 'Không báo, không nhả chỗ cho người khác.' }
        ] },
        { p: [
          'Điểm đau lớn nhất là bước 2 và 3: <strong>chi phí di chuyển</strong> và <strong>sự không chắc chắn</strong>. Cơ hội thiết kế: đưa thông tin “còn chỗ” lên trước khi sinh viên rời nhà, và biến việc nhả chỗ thành mặc định thay vì hành vi tốt bụng.'
        ] },

        { h: '03', t: 'Luồng Nghiệp Vụ & Mô Hình Trạng Thái', p: [
          'Mình thiết kế luồng đặt chỗ theo khung giờ 60 phút, tối đa 3 khung liên tiếp cho mỗi sinh viên, mở đặt trước 7 ngày. Điểm cốt lõi là cơ chế <strong>check-in QR trong 15 phút</strong> và <strong>tự động nhả chỗ</strong> khi quá hạn.'
        ] },
        { flow: [
          { label: '01', title: 'Chọn chỗ', desc: 'Bản đồ tầng hiển thị chỗ trống theo khung giờ.' },
          { label: '02', title: 'Giữ chỗ', desc: 'Hệ thống giữ 5 phút để hoàn tất xác nhận.' },
          { label: '03', title: 'Xác nhận', desc: 'Nhận mã QR và nhắc lịch qua email/thông báo.' },
          { label: '04', title: 'Check-in', desc: 'Quét QR tại bàn hoặc tại cổng trong 15 phút đầu.' },
          { label: '05', title: 'Tự động nhả', desc: 'Quá 15 phút không check-in → chỗ về trạng thái trống.' },
          { label: '06', title: 'Gia hạn', desc: 'Nếu khung sau còn trống, gia hạn một chạm.' },
          { label: '07', title: 'Check-out', desc: 'Trả chỗ sớm để người trong danh sách chờ nhận thông báo.' }
        ] },
        { p: ['Máy trạng thái của một chỗ ngồi trong một khung giờ:'] },
        { table: {
          head: ['Trạng thái', 'Điều kiện vào', 'Điều kiện ra'],
          rows: [
            ['AVAILABLE', 'Không có booking hiệu lực', 'Có người đặt → HELD'],
            ['HELD', 'Đang thanh toán/xác nhận, tối đa 5 phút', 'Hết 5 phút → AVAILABLE; xác nhận → RESERVED'],
            ['RESERVED', 'Đã xác nhận, chưa tới giờ hoặc trong 15 phút đầu', 'Check-in → OCCUPIED; quá 15 phút → NO_SHOW'],
            ['OCCUPIED', 'Đã check-in QR', 'Hết khung giờ hoặc check-out → COMPLETED'],
            ['NO_SHOW', 'Không check-in đúng hạn', 'Ghi nhận vào hồ sơ, chỗ trả về AVAILABLE'],
            ['BLOCKED', 'Thủ thư khóa chỗ (bảo trì, sự kiện)', 'Thủ thư mở khóa']
          ]
        } },
        { p: [
          'Quy tắc chống lạm dụng: 2 lần no-show trong 30 ngày → tạm khóa quyền đặt trước 7 ngày, vẫn được dùng chỗ trống tức thời. Danh sách chờ (waitlist) được xử lý theo thứ tự, thông báo đẩy và giữ chỗ 10 phút cho người đầu tiên.'
        ] },
        { p: ['Mô hình dữ liệu mức logic:'] },
        { table: {
          head: ['Thực thể', 'Thuộc tính chính', 'Quan hệ'],
          rows: [
            ['Area', 'area_id, name, floor, open_time, close_time', '1–n Seat'],
            ['Seat', 'seat_id, area_id, code, type (cá nhân/nhóm), capacity', '1–n Booking'],
            ['Slot', 'slot_id, start_time, end_time', '1–n Booking'],
            ['Booking', 'booking_id, user_id, seat_id, slot_id, status, qr_token, checked_in_at', 'n–1 User, Seat, Slot'],
            ['WaitlistEntry', 'entry_id, user_id, seat_id, slot_id, position, expires_at', 'n–1 Seat, Slot'],
            ['Penalty', 'penalty_id, user_id, reason, created_at, expires_at', 'n–1 User'],
            ['CheckLog', 'log_id, booking_id, method (QR/manual), created_at', 'Dùng để đối soát']
          ]
        } },

        { h: '04', t: 'Giải Pháp & Phạm Vi MVP', p: [
          'MVP giải quyết đúng một câu hỏi: “Chỗ này có trống không, và ai đang giữ nó?” Mình loại bỏ các tính năng hấp dẫn nhưng làm loãng phạm vi.'
        ] },
        { table: {
          head: ['Ưu tiên', 'Tính năng', 'Lý do'],
          rows: [
            ['Must', 'Bản đồ chỗ trống theo khung giờ', 'Giải quyết chi phí di chuyển'],
            ['Must', 'Đặt chỗ + mã QR check-in', 'Xác thực người tới'],
            ['Must', 'Tự động nhả chỗ sau 15 phút', 'Giải quyết no-show'],
            ['Must', 'Màn hình quản trị cho thủ thư', 'Thay việc kiểm tra thủ công'],
            ['Should', 'Waitlist + thông báo đẩy', 'Tăng công suất thật'],
            ['Should', 'Lịch sử đặt chỗ và điểm uy tín', 'Tạo chế tài nhẹ'],
            ['Could', 'Gợi ý chỗ gần bạn học / theo thói quen', 'Cá nhân hóa'],
            ['Won’t (MVP)', 'Thanh toán, camera AI đếm người, app native', 'Chi phí và quyền riêng tư']
          ]
        } },
        { p: [
          'Prototype Figma gồm 9 màn hình: bản đồ tầng, bộ lọc khung giờ, xác nhận đặt chỗ, mã QR, trạng thái check-in, danh sách chờ, lịch sử, màn hình thủ thư và màn hình khóa chỗ. Mình kiểm thử luồng bằng 5 sinh viên: 4/5 hoàn thành đặt chỗ trong dưới 60 giây mà không cần hướng dẫn.'
        ] },
        { p: ['Trường hợp biên:'] },
        { ul: [
          'Mất mạng khi check-in: cho phép thủ thư check-in thủ công, ghi log phương thức.',
          'Đổi chỗ trong 15 phút đầu: cho phép một lần, miễn chỗ cũ được nhả ngay.',
          'Sinh viên tới muộn nhưng chỗ đã bị người khác nhận: hiển thị chỗ trống gần nhất và đưa vào đầu waitlist.',
          'Sự kiện của trường chiếm khu vực: thủ thư khóa chỗ hàng loạt, hệ thống thông báo cho người đã đặt.'
        ] },

        { h: '05', t: 'Chỉ Số Kỳ Vọng', p: [
          'Hai chỉ số quan trọng nhất là <strong>tỷ lệ chỗ được dùng thật</strong> và <strong>tỷ lệ no-show</strong>. Hai chỉ số này kéo ngược nhau, nên phải đo cùng lúc để tránh tối ưu một chiều.'
        ] },
        { metrics: [
          { v: '< 10%', l: 'No-show Rate', p: 'Từ mức ~30% quan sát được, mục tiêu dưới 10% sau 6 tuần.' },
          { v: '+20%', l: 'Công suất chỗ', p: 'Tỷ lệ giờ có người ngồi thật trên tổng giờ mở cửa.' },
          { v: '< 2 phút', l: 'Thời gian tìm chỗ', p: 'Từ lúc vào thư viện tới khi ngồi.' },
          { v: '≥ 55%', l: 'Adoption Rate', p: 'Sinh viên dùng nền tảng ít nhất 1 lần trong mùa thi.' },
          { v: '≥ 95%', l: 'Check-in thành công', p: 'Tỷ lệ QR quét được trong lần đầu.' },
          { v: '≥ 40%', l: 'Waitlist nhận chỗ', p: 'Người trong danh sách chờ được nhả chỗ.' }
        ] },
        { p: [
          'Kế hoạch đo: thử nghiệm tại một tầng trong 4 tuần, so sánh với tầng đối chứng. Dữ liệu lấy từ log booking, log check-in và một đợt quan sát trực tiếp 2 ngày/tuần. Tiêu chí thành công của thử nghiệm: no-show giảm ít nhất 50% so với tầng đối chứng mà không tăng số khiếu nại.'
        ] },
        { tags: ['User Journey Map', 'State machine', 'MVP Scope', 'QR check-in', 'Waitlist', 'Adoption & No-show'] }
      ]
    }
  ];

  /* ---------------------------------------------------------
     2. Navigation state + scroll progress
     --------------------------------------------------------- */
  const nav = $('#site-nav');
  const progressBar = $('#progress-bar');

  function onScrollNav() {
    const y = window.scrollY || document.documentElement.scrollTop;
    nav.classList.toggle('scrolled', y > 40);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
  }
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  /* ---------------------------------------------------------
     3. Hero parallax (mouse + scroll)
     --------------------------------------------------------- */
  const hero = $('#hero');
  const heroContent = $('#hero-content');
  let heroRaf = 0;
  let pointer = { x: 0, y: 0 };

  function applyHeroVars() {
    heroRaf = 0;
    hero.style.setProperty('--mx', pointer.x.toFixed(3));
    hero.style.setProperty('--my', pointer.y.toFixed(3));
    if (heroContent) {
      heroContent.style.transform = `translate3d(${(-pointer.x * 8).toFixed(2)}px, ${(-pointer.y * 6).toFixed(2)}px, 0)`;
    }
  }

  if (hero && !reduceMotion && !isTouch && window.matchMedia('(min-width: 821px)').matches) {
    window.addEventListener('pointermove', (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!heroRaf) heroRaf = requestAnimationFrame(applyHeroVars);
    }, { passive: true });

    window.addEventListener('scroll', () => {
      const y = Math.min(window.scrollY, window.innerHeight);
      hero.style.setProperty('--sy', y.toFixed(1));
    }, { passive: true });
  }

  /* ---------------------------------------------------------
     4. Fireflies canvas
     --------------------------------------------------------- */
  (function fireflies() {
    const canvas = $('#fireflies');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const hasCtx = !!ctx && !!ctx.createRadialGradient;
    if (!hasCtx) return;

    let w = 0, h = 0, dpr = 1;
    let particles = [];
    let raf = 0;
    let running = true;

    const palette = [
      [234, 179, 8],
      [245, 158, 11],
      [16, 185, 129],
      [253, 230, 138]
    ];

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function build() {
      const mobile = w < 768;
      const count = reduceMotion ? 0 : mobile ? 16 : Math.min(64, Math.round((w * h) / 34000));
      particles = [];
      for (let i = 0; i < count; i++) {
        const c = palette[i % palette.length];
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.7 + Math.random() * 1.9,
          vx: (Math.random() - 0.5) * 0.18,
          vy: -0.06 - Math.random() * 0.22,
          phase: Math.random() * Math.PI * 2,
          speed: 0.006 + Math.random() * 0.012,
          alpha: 0.25 + Math.random() * 0.5,
          c
        });
      }
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.speed;

        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }

        const flicker = 0.55 + Math.sin(p.phase) * 0.45;
        const a = p.alpha * flicker;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 9);
        g.addColorStop(0, `rgba(${p.c[0]},${p.c[1]},${p.c[2]},${a})`);
        g.addColorStop(0.35, `rgba(${p.c[0]},${p.c[1]},${p.c[2]},${a * 0.35})`);
        g.addColorStop(1, `rgba(${p.c[0]},${p.c[1]},${p.c[2]},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255,251,225,${Math.min(1, a * 1.5)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.6, p.r * 0.55), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
      if (running) raf = requestAnimationFrame(draw);
    }

    function start() {
      if (rx.matches || raf) return;
      running = true;
      raf = requestAnimationFrame(draw);
    }
    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    const rx = window.matchMedia('(prefers-reduced-motion: reduce)');

    size();
    build();

    if (reduceMotion) {
      draw(0);
    } else {
      start();
    }

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { size(); build(); if (reduceMotion) draw(0); }, 180);
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else if (!reduceMotion) start();
    });
  })();

  /* ---------------------------------------------------------
     5. Scroll reveal
     --------------------------------------------------------- */
  (function reveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const siblings = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.classList.contains('reveal')) : [];
        const idx = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = Math.min(idx, 3) * 100 + 'ms';
        el.classList.add('is-visible');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
  })();

  /* ---------------------------------------------------------
     6. 3D tilt on grimoires
     --------------------------------------------------------- */
  (function tilt() {
    const canTilt = !reduceMotion && !isTouch && window.matchMedia('(min-width: 821px)').matches;
    if (!canTilt) return;

    $$('.grimoire').forEach((card) => {
      const inner = $('.grimoire-inner', card);
      if (!inner) return;

      card.addEventListener('pointermove', (e) => {
        const r = inner.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        inner.style.setProperty('--ry', ((px - 0.5) * 13).toFixed(2) + 'deg');
        inner.style.setProperty('--rx', ((0.5 - py) * 9).toFixed(2) + 'deg');
        inner.style.transition = 'transform 90ms linear, box-shadow 400ms ease, border-color 400ms ease';
      });

      card.addEventListener('pointerleave', () => {
        inner.style.setProperty('--ry', '0deg');
        inner.style.setProperty('--rx', '0deg');
        inner.style.transition = 'transform 500ms cubic-bezier(0.22,0.61,0.36,1), box-shadow 400ms ease, border-color 400ms ease';
      });
    });
  })();

  /* ---------------------------------------------------------
     7. Audio engine (Web Audio API, no assets)
     --------------------------------------------------------- */
  const Sound = {
    ctx: null,
    master: null,
    ambient: null,
    enabled: false,
    bus: null,
    reverb: null,
    playing: false,
    step: 0,
    nextTime: 0,
    timer: 0,
    drone: null,
    droneGain: null,

    /* ---- original celtic-fantasy score (D minor, 74 BPM) ---- */
    CHORDS: [
      [62, 65, 69, 74],
      [58, 62, 65, 70],
      [65, 69, 72, 77],
      [60, 64, 67, 72]
    ],
    BASS: [50, 46, 41, 48],
    ARP: [0, 1, 2, 3, 2, 1, 0, 2],
    MELODY: [
      69, 0, 0, 74, 77, 0, 76, 0,
      74, 0, 70, 0, 67, 0, 65, 0,
      69, 0, 72, 0, 77, 0, 0, 76,
      72, 0, 67, 0, 64, 0, 62, 0,
      81, 0, 0, 77, 74, 0, 72, 0,
      70, 0, 74, 0, 77, 0, 0, 74,
      69, 0, 72, 0, 69, 0, 65, 0,
      64, 0, 67, 0, 72, 0, 74, 0
    ],

    ensure() {
      if (this.ctx) return this.ctx;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      this.master.connect(this.ctx.destination);
      return this.ctx;
    },

    noiseBuffer(seconds) {
      const ctx = this.ctx;
      const len = Math.floor(ctx.sampleRate * seconds);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.2;
      }
      return buf;
    },

    makeReverb() {
      const ctx = this.ctx;
      const len = Math.floor(ctx.sampleRate * 2.4);
      const buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
        }
      }
      const conv = ctx.createConvolver();
      conv.buffer = buf;
      const wet = ctx.createGain();
      wet.gain.value = 0.5;
      conv.connect(wet);
      wet.connect(this.master);
      this.reverb = conv;
    },

    startDrone() {
      if (this.drone) return;
      const ctx = this.ctx;
      const dg = ctx.createGain();
      dg.gain.setValueAtTime(0.0001, ctx.currentTime);
      dg.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 3);
      dg.connect(this.bus);
      if (this.reverb) dg.connect(this.reverb);

      const freqs = [73.42, 110, 146.83];
      this.drone = freqs.map((f, i) => {
        const o = ctx.createOscillator();
        o.type = i === 2 ? 'sine' : 'triangle';
        o.frequency.value = f;
        o.detune.value = (i - 1) * 5;
        const g = ctx.createGain();
        g.gain.value = i === 2 ? 0.18 : 0.4;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 360;
        o.connect(g);
        g.connect(lp);
        lp.connect(dg);
        o.start();
        return o;
      });
      this.droneGain = dg;
    },

    stopDrone() {
      if (!this.drone) return;
      const t = this.ctx.currentTime;
      if (this.droneGain) {
        const g = this.droneGain;
        g.gain.cancelScheduledValues(t);
        g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1);
      }
      const nodes = this.drone;
      this.drone = null;
      this.droneGain = null;
      setTimeout(() => {
        nodes.forEach((o) => { try { o.stop(); } catch (e) {} });
      }, 1200);
    },

    startMusic() {
      if (!this.ensure() || this.playing) return;
      const ctx = this.ctx;
      if (ctx.state === 'suspended') ctx.resume();

      if (!this.reverb) this.makeReverb();
      if (!this.bus) {
        this.bus = ctx.createGain();
        this.bus.gain.value = 0;
        this.bus.connect(this.master);
      }

      this.playing = true;
      this.step = 0;
      this.nextTime = ctx.currentTime + 0.2;

      const t = ctx.currentTime;
      this.bus.gain.cancelScheduledValues(t);
      this.bus.gain.setValueAtTime(0.0001, t);
      this.bus.gain.exponentialRampToValueAtTime(0.2, t + 3.2);

      this.startDrone();
      clearInterval(this.timer);
      this.timer = setInterval(() => this.tick(), 120);
      this.tick();
    },

    stopMusic() {
      this.playing = false;
      clearInterval(this.timer);
      this.timer = 0;
      if (!this.ctx || !this.bus) return;
      const t = this.ctx.currentTime;
      this.bus.gain.cancelScheduledValues(t);
      this.bus.gain.setValueAtTime(Math.max(0.0001, this.bus.gain.value), t);
      this.bus.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
      this.stopDrone();
    },

    tick() {
      if (!this.playing) return;
      const ctx = this.ctx;
      const stepDur = 60 / 74 / 2;
      const now = ctx.currentTime;
      // if the tab slept, skip ahead instead of firing the missed notes at once
      if (this.nextTime < now - 0.25) this.nextTime = now + 0.05;
      const horizon = now + 0.7;
      while (this.nextTime < horizon) {
        this.scheduleStep(this.step, this.nextTime);
        this.nextTime += stepDur;
        this.step = (this.step + 1) % 64;
      }
    },

    scheduleStep(step, time) {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      // four-chord progression repeats under the eight-bar melody
      const chord = this.CHORDS[bar % this.CHORDS.length];

      const note = chord[this.ARP[beat]];
      const vel = 0.085 + (beat === 0 ? 0.045 : 0) + (beat % 2 === 0 ? 0.015 : 0);
      this.pluck(time, note, vel, 1.6);

      if (beat === 0 || beat === 4) {
        this.bassNote(time, this.BASS[bar % this.BASS.length], 0.15, 2.6);
        this.drum(time, beat === 0 ? 0.13 : 0.075);
      }
      if (beat === 6 && bar % 2 === 1) this.drum(time, 0.045);

      const mel = this.MELODY[step];
      if (mel) this.flute(time, mel, 0.055, 1.5);
    },

    pluck(time, midi, vol, dur) {
      const ctx = this.ctx;
      const f = 440 * Math.pow(2, (midi - 69) / 12);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.exponentialRampToValueAtTime(vol, time + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(f * 7, time);
      lp.frequency.exponentialRampToValueAtTime(Math.max(420, f * 1.3), time + dur * 0.85);

      const o1 = ctx.createOscillator();
      o1.type = 'triangle';
      o1.frequency.value = f;
      const o2 = ctx.createOscillator();
      o2.type = 'sine';
      o2.frequency.value = f * 2.01;
      const shim = ctx.createGain();
      shim.gain.value = 0.22;

      o1.connect(lp);
      o2.connect(shim);
      shim.connect(lp);
      lp.connect(g);
      g.connect(this.bus);
      if (this.reverb) g.connect(this.reverb);

      o1.start(time); o2.start(time);
      o1.stop(time + dur + 0.05); o2.stop(time + dur + 0.05);
    },

    bassNote(time, midi, vol, dur) {
      const ctx = this.ctx;
      const f = 440 * Math.pow(2, (midi - 69) / 12);
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.value = f;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 320;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.exponentialRampToValueAtTime(vol, time + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
      o.connect(lp); lp.connect(g); g.connect(this.bus);
      o.start(time); o.stop(time + dur + 0.1);
    },

    flute(time, midi, vol, dur) {
      const ctx = this.ctx;
      const f = 440 * Math.pow(2, (midi - 69) / 12);
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;

      const vib = ctx.createOscillator();
      vib.frequency.value = 4.6;
      const vibGain = ctx.createGain();
      vibGain.gain.value = f * 0.004;
      vib.connect(vibGain);
      vibGain.connect(o.frequency);

      const o2 = ctx.createOscillator();
      o2.type = 'triangle';
      o2.frequency.value = f * 2;
      const o2g = ctx.createGain();
      o2g.gain.value = 0.12;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1900;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.exponentialRampToValueAtTime(vol, time + 0.1);
      g.gain.setValueAtTime(vol, time + dur * 0.6);
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      o.connect(lp);
      o2.connect(o2g);
      o2g.connect(lp);
      lp.connect(g);
      g.connect(this.bus);
      if (this.reverb) g.connect(this.reverb);

      o.start(time); o2.start(time); vib.start(time);
      o.stop(time + dur + 0.1);
      o2.stop(time + dur + 0.1);
      vib.stop(time + dur + 0.1);
    },

    drum(time, vol) {
      const ctx = this.ctx;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer(0.2);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 190;
      bp.Q.value = 0.9;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.exponentialRampToValueAtTime(vol, time + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.18);
      src.connect(bp); bp.connect(g); g.connect(this.bus);
      src.start(time); src.stop(time + 0.22);

      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(95, time);
      o.frequency.exponentialRampToValueAtTime(48, time + 0.16);
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.0001, time);
      og.gain.exponentialRampToValueAtTime(vol * 0.8, time + 0.008);
      og.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
      o.connect(og); og.connect(this.bus);
      o.start(time); o.stop(time + 0.24);
    },

    bell(volume = 0.12) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const t = ctx.currentTime;
      const notes = [660, 990, 1320];
      notes.forEach((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(volume / (i + 1.4), t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
        o.connect(g).connect(this.master);
        o.start(t);
        o.stop(t + 2.3);
      });
    },

    pageFlip(volume = 0.34) {
      if (!this.ensure()) return;
      const ctx = this.ctx;
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime;

      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer(0.5);

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 1.1;
      bp.frequency.setValueAtTime(2400, t);
      bp.frequency.exponentialRampToValueAtTime(420, t + 0.34);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(volume, t + 0.045);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);

      src.connect(bp).connect(g).connect(this.master);
      src.start(t);
      src.stop(t + 0.5);

      // soft thud of the cover
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(140, t + 0.28);
      o.frequency.exponentialRampToValueAtTime(60, t + 0.5);
      og.gain.setValueAtTime(0.0001, t + 0.28);
      og.gain.exponentialRampToValueAtTime(volume * 0.5, t + 0.32);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.62);
      o.connect(og).connect(this.master);
      o.start(t + 0.28);
      o.stop(t + 0.7);
    },

    async toggle() {
      this.enabled = !this.enabled;
      if (this.enabled) {
        this.ensure();
        if (this.ctx && this.ctx.state === 'suspended') await this.ctx.resume();
        this.startMusic();
      } else {
        this.stopMusic();
      }
      return this.enabled;
    }
  };

  const soundBtn = $('#sound-toggle');
  if (soundBtn) {
    const label = $('.sound-label', soundBtn);
    soundBtn.addEventListener('click', async () => {
      // UX sound is optional; page flip gives feedback either way
      if (!Sound.enabled) {
        Sound.pageFlip(0.22);
      }
      const on = await Sound.toggle();
      soundBtn.setAttribute('aria-pressed', String(on));
      soundBtn.setAttribute('aria-label', on ? 'Tắt nhạc nền Celtic' : 'Bật nhạc nền Celtic');
      if (label) label.textContent = on ? 'Nhạc nền: bật' : 'Nhạc nền: tắt';
    });
  }

  /* ---------------------------------------------------------
     8. Case study reader
     --------------------------------------------------------- */
  const modal = $('#case-modal');
  const reader = $('.reader', modal);
  const body = $('#case-body');
  const titleEl = $('#case-title');
  const subEl = $('#case-sub');
  const indexEl = $('#case-index');
  const metaEl = $('#case-meta');
  const prevBtn = $('#case-prev');
  const nextBtn = $('#case-next');
  let currentIndex = 0;
  let lastFocused = null;

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function flowHTML(steps) {
    return `<div class="flow">${steps.map((s) => `
      <div class="flow-step">
        <span>${esc(s.label)}</span>
        <b>${esc(s.title)}</b>
        <p>${esc(s.desc)}</p>
      </div>`).join('')}</div>`;
  }

  function tableHTML(t) {
    return `<div class="case-table-wrap" style="overflow-x:auto">
      <table class="case-table">
        <thead><tr>${t.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${t.rows.map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>`;
  }

  function personaHTML(list) {
    return `<div class="case-personas">${list.map((p) => `
      <div class="persona">
        <div class="persona-name">${esc(p.name)}<span>${esc(p.role)}</span></div>
        <p class="persona-goal"><strong>Mục tiêu:</strong> ${esc(p.goal)}</p>
        <p class="persona-pain"><strong>Nỗi đau:</strong> ${esc(p.pain)}</p>
      </div>`).join('')}</div>`;
  }

  function metricsHTML(list) {
    return `<div class="case-metrics">${list.map((m) => `
      <div class="metric"><b>${esc(m.v)}</b><span>${esc(m.l)}</span><p>${esc(m.p)}</p></div>`).join('')}</div>`;
  }

  function buildSections(blocks) {
    let out = '';
    let open = false;
    blocks.forEach((b) => {
      if (b.h) {
        if (open) out += '</section>';
        out += `<section class="case-block"><h3><span class="num">${esc(b.h)}</span>${esc(b.t)}</h3>`;
        open = true;
        return;
      }
      if (b.p) out += b.p.map((p) => `<p>${p}</p>`).join('');
      else if (b.ul) out += `<ul class="case-list">${b.ul.map((li) => `<li>${li}</li>`).join('')}</ul>`;
      else if (b.quote) out += `<blockquote class="case-quote">“${esc(b.quote)}”</blockquote>`;
      else if (b.personas) out += personaHTML(b.personas);
      else if (b.flow) out += flowHTML(b.flow);
      else if (b.metrics) out += metricsHTML(b.metrics);
      else if (b.table) out += tableHTML(b.table);
      else if (b.tags) out += `<div class="case-tags">${b.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>`;
    });
    if (open) out += '</section>';
    return out;
  }

  function openCase(index) {
    const project = PROJECTS[index];
    if (!project) return;
    currentIndex = index;

    titleEl.textContent = project.title;
    subEl.textContent = project.sub;
    indexEl.textContent = `${project.index} · Case Study Reader`;
    metaEl.innerHTML = project.meta.map((m) => `<li>${esc(m)}</li>`).join('');
    body.innerHTML = buildSections(project.blocks);
    body.scrollTop = 0;

    prevBtn.textContent = '← ' + PROJECTS[(index + PROJECTS.length - 1) % PROJECTS.length].index;
    const nextTitle = PROJECTS[(index + 1) % PROJECTS.length];
    nextBtn.textContent = nextTitle.index + ' →';

    if (!modal.classList.contains('is-open')) {
      lastFocused = document.activeElement;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      Sound.pageFlip();
      requestAnimationFrame(() => {
        const closeBtn = $('.reader-close', modal);
        if (closeBtn) closeBtn.focus({ preventScroll: true });
      });
    } else {
      Sound.pageFlip(0.24);
    }

    const url = new URL(window.location.href);
    url.hash = 'case-' + project.id;
    history.replaceState(null, '', url);
  }

  function closeCase() {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    Sound.pageFlip(0.18);
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
    const url = new URL(window.location.href);
    url.hash = '';
    history.replaceState(null, '', url);
  }

  $$('.grimoire').forEach((card) => {
    const id = card.dataset.project;
    const idx = PROJECTS.findIndex((p) => p.id === id);
    card.addEventListener('click', () => openCase(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCase(idx);
      }
    });
  });

  $$('[data-close]', modal).forEach((el) => el.addEventListener('click', closeCase));
  prevBtn.addEventListener('click', () => openCase((currentIndex + PROJECTS.length - 1) % PROJECTS.length));
  nextBtn.addEventListener('click', () => openCase((currentIndex + 1) % PROJECTS.length));

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') { closeCase(); return; }
    if (e.key === 'Tab') {
      const focusables = $$('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])', reader)
        .filter((el) => !el.disabled && el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // deep link support: #case-finsplit
  (function deepLink() {
    const m = /^#case-([a-z]+)$/.exec(window.location.hash);
    if (!m) return;
    const idx = PROJECTS.findIndex((p) => p.id === m[1]);
    if (idx >= 0) setTimeout(() => openCase(idx), 500);
  })();

  /* ---------------------------------------------------------
     9. Letter form
     --------------------------------------------------------- */
  (function letter() {
    const form = $('#letter-form');
    if (!form) return;
    const name = $('#f-name');
    const email = $('#f-email');
    const message = $('#f-message');
    const success = $('#letter-success');
    const mailto = $('#mailto-link');
    const dateEl = $('#letter-date');
    const btn = $('#seal-btn');

    const today = new Date();
    if (dateEl) {
      dateEl.textContent = today.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
    }

    function setError(field, msg) {
      const wrap = field.closest('.field');
      const slot = wrap ? $('.field-error', wrap) : null;
      if (wrap) wrap.classList.toggle('has-error', !!msg);
      if (slot) slot.textContent = msg || '';
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }

    function validate() {
      let ok = true;
      if (name.value.trim().length < 2) { setError(name, 'Vui lòng nhập tên của bạn (ít nhất 2 ký tự).'); ok = false; }
      else setError(name, '');

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
      if (!emailOk) { setError(email, 'Email chưa đúng định dạng.'); ok = false; }
      else setError(email, '');

      if (message.value.trim().length < 10) { setError(message, 'Nội dung cần ít nhất 10 ký tự.'); ok = false; }
      else setError(message, '');

      return ok;
    }

    [name, email, message].forEach((f) => {
      f.addEventListener('input', () => {
        if (f.closest('.field')?.classList.contains('has-error')) setError(f, '');
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate()) {
        const firstBad = form.querySelector('.has-error input, .has-error textarea');
        if (firstBad) firstBad.focus();
        return;
      }

      const subject = `[Guild Hall] Thư từ ${name.value.trim()}`;
      const bodyText = `Xin chào Nhiên,\n\n${message.value.trim()}\n\n— ${name.value.trim()}\nEmail: ${email.value.trim()}`;
      mailto.href = `mailto:tranhuynhien901@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

      form.classList.add('is-sealed');
      success.hidden = false;
      Sound.pageFlip(0.2);
      if (btn) {
        btn.disabled = true;
        const span = btn.querySelector('span');
        if (span) span.textContent = 'Đã niêm phong';
      }
      success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    });
  })();

  /* ---------------------------------------------------------
     10. Smooth in-page anchors that respect reduced motion
     --------------------------------------------------------- */
  document.documentElement.style.scrollBehavior = reduceMotion ? 'auto' : '';

})();
