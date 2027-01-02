'use strict';

/* Mô-đun Cô đọng kiến thức trọng tâm Lịch sử 12 (Nguyên lý Pareto 80/20 · Ôn tập cuối học kì I)
   Độc lập 100% offline / file://, tiền tố CSS tt-* để không xung đột style.css / practice.css / de-thi.css. */
(function (global) {
  const STRATEGY_HTML = `<strong>Chiến lược ôn tập Pareto 80/20</strong>
    <p>Qua phân tích toàn bộ ngân hàng câu hỏi ôn tập cuối kì I, đề thi tập trung dày đặc vào <strong>4 trục kiến thức</strong>: (1) Phân biệt Mục tiêu – Nguyên tắc – Vai trò của các tổ chức quốc tế (LHQ, ASEAN); (2) Mốc chuyển biến của Trật tự hai cực I-an-ta sang xu thế Đa cực; (3) Diễn biến, tính chất và nghệ thuật quân sự của Cách mạng tháng Tám và hai cuộc kháng chiến (1945–1975); (4) Chủ quyền biên giới, biển đảo sau 1975 và bài học lịch sử xuyên suốt.</p>`;

  const TABS = [
    { id: 'all', label: 'Tất cả' },
    { id: 'cd1', label: 'Chủ đề 1' },
    { id: 'cd2', label: 'Chủ đề 2' },
    { id: 'cd3', label: 'Chủ đề 3' },
    { id: 'p4', label: 'Bẫy trắc nghiệm' }
  ];

  const SECTIONS = [
    {
      id: 'bai-1',
      cat: 'cd1',
      groupTitle: 'Chủ đề 1: Thế giới trong và sau Chiến tranh lạnh',
      short: 'Bài 1',
      title: 'Bài 1. Liên hợp quốc (LHQ)',
      practiceHref: '#gioi-han/1',
      practiceLabel: 'Luyện Bài 1',
      blocks: [
        {
          type: 'list',
          items: [
            '<strong>Bối cảnh &amp; Quá trình hình thành:</strong> Gắn liền với giai đoạn cuối Chiến tranh thế giới thứ hai (CTTTG II), các nước Đồng minh cần hợp tác tiêu diệt phát xít và lập tổ chức quốc tế thay thế Hội Quốc liên. Mốc cốt lõi: <strong>12/6/1941</strong> (Tuyên bố Luân Đôn) → <strong>1/1/1942</strong> (26 nước kí Tuyên bố LHQ) → <strong>28/11–1/12/1943</strong> (Hội nghị Tê-hê-ran: Xô, Mỹ, Anh khẳng định quyết tâm) → <strong>4–11/2/1945</strong> (Hội nghị I-an-ta thống nhất thành lập) → <strong>25/4–26/6/1945</strong> (Hội nghị Xan Phran-xi-xcô với 50 nước thông qua Hiến chương) → <strong>24/10/1945</strong> (LHQ chính thức thành lập khi Hiến chương được phê chuẩn).',
            '<strong>Cơ cấu tổ chức:</strong> <strong>Đại hội đồng</strong> (cơ quan lớn nhất, họp mỗi năm 1 lần); <strong>Hội đồng Bảo an</strong> (cơ quan chính trị quan trọng nhất, chịu trách nhiệm duy trì hòa bình và an ninh thế giới, nguyên tắc nhất trí của 5 ủy viên thường trực: Nga, Mỹ, Anh, Pháp, Trung Quốc); <strong>Ban Thư ký</strong> (hành chính – tổ chức, đứng đầu là Tổng thư kí nhiệm kì 5 năm).',
            '<strong>Hạn chế, thách thức &amp; Liên hệ Việt Nam:</strong> Uy tín LHQ chịu thách thức khi các nước lớn trong HĐBA tham gia xung đột (Mỹ–Iraq, Nga–Ukraina). Việt Nam gia nhập ngày <strong>20/9/1977</strong> (thành viên thứ 149), đóng góp toàn diện trên 3 trụ cột (Hòa bình–an ninh, Phát triển, Quyền con người; cử sĩ quan gìn giữ hòa bình tại Nam Xu-đăng). Nguyên tắc LHQ được Việt Nam vận dụng giải quyết vấn đề Biển Đông hiện nay là <strong>giải quyết các tranh chấp quốc tế bằng biện pháp hòa bình</strong>.'
          ]
        },
        {
          type: 'table',
          caption: 'So sánh Mục tiêu, Nguyên tắc hoạt động và Vai trò thực tiễn của Liên hợp quốc',
          headers: ['Mục tiêu (Điều 1 Hiến chương)', 'Nguyên tắc hoạt động (Điều 2)', 'Vai trò thực tiễn (Từ 1945)'],
          rows: [
            [
              '<ul><li><strong>Duy trì hòa bình và an ninh quốc tế</strong> (mục tiêu hàng đầu, cơ sở cho các mục tiêu khác).</li><li>Thúc đẩy quan hệ hữu nghị giữa các dân tộc.</li><li>Hợp tác quốc tế về kinh tế, xã hội, văn hóa, nhân đạo, bảo đảm quyền con người.</li><li>Là trung tâm điều hòa hoạt động của các quốc gia.</li></ul>',
              '<ul><li>Bình đẳng về chủ quyền quốc gia.</li><li>Tôn trọng toàn vẹn lãnh thổ và độc lập chính trị.</li><li><strong>Giải quyết tranh chấp bằng biện pháp hòa bình.</strong></li><li>Từ bỏ đe dọa hoặc sử dụng vũ lực.</li><li>Không can thiệp công việc nội bộ.</li><li>Tôn trọng nghĩa vụ và luật pháp quốc tế.</li></ul>',
              '<ul><li><strong>Duy trì hòa bình:</strong> Ngăn chặn không để xảy ra chiến tranh thế giới mới; soạn thảo công ước giải trừ quân bị, chống chạy đua vũ trang; thúc đẩy phi thực dân hóa (<strong>Tuyên ngôn 1960</strong> về thủ tiêu hoàn toàn chủ nghĩa thực dân).</li><li><strong>Thúc đẩy phát triển:</strong> Hỗ trợ vốn, tri thức, kĩ thuật, nhân lực cho nước đang phát triển.</li><li><strong>Quyền con người &amp; VH-XH:</strong> <strong>Tuyên ngôn Quốc tế Nhân quyền (1948)</strong>, Mục tiêu Phát triển Thiên niên kỉ (xóa đói nghèo, bình đẳng giới, phòng chống HIV/AIDS...), <strong>Chương trình nghị sự 2030</strong> (17 mục tiêu: giáo dục chất lượng, nước sạch vệ sinh, ứng phó biến đổi khí hậu...).</li></ul>'
            ]
          ]
        }
      ]
    },
    {
      id: 'bai-2',
      cat: 'cd1',
      groupTitle: 'Chủ đề 1: Thế giới trong và sau Chiến tranh lạnh',
      short: 'Bài 2',
      title: 'Bài 2. Trật tự thế giới trong Chiến tranh lạnh (Trật tự hai cực I-an-ta: 1945–1991)',
      practiceHref: '#gioi-han/2',
      practiceLabel: 'Luyện Bài 2',
      blocks: [
        {
          type: 'list',
          items: [
            '<strong>Hội nghị I-an-ta (4–11/2/1945):</strong> Đầu năm 1945, CTTTG II sắp kết thúc, đặt ra 3 vấn đề cấp bách (đánh bại phát xít, tổ chức lại thế giới, phân chia quyền lợi). Gồm 3 cường quốc <strong>Liên Xô, Mỹ, Anh</strong>. Ba quyết định lớn: (1) Tiêu diệt tận gốc phát xít Đức và quân phiệt Nhật (Liên Xô tham chiến chống Nhật ở châu Á); (2) Thành lập Liên hợp quốc; (3) Thỏa thuận đóng quân và phân chia phạm vi ảnh hưởng ở châu Âu và châu Á → <em>tạo khuôn khổ Trật tự hai cực I-an-ta</em>.',
            {
              html: '<strong>Phân chia phạm vi ảnh hưởng:</strong>',
              sub: [
                '<strong>Liên Xô:</strong> Đóng quân và ảnh hưởng ở Đông Đức, Đông Béc-lin, Đông Âu; tại châu Á: khôi phục quyền lợi Nga mất sau chiến tranh Nga–Nhật 1904–1905 (Nam đảo Xa-kha-lin, 4 đảo quần đảo Cu-rin), thuê cảng Lữ Thuận, đường sắt Xi-bê-ri-a – Trường Xuân, Hoa Đông, Nam Mãn Châu; kiểm soát Bắc vĩ tuyến 38 bán đảo Triều Tiên; <em>Mông Cổ giữ nguyên hiện trạng</em>.',
                '<strong>Mỹ và phương Tây:</strong> Đóng quân và ảnh hưởng ở Tây Đức, Tây Béc-lin, Tây Âu; chiếm đóng Nhật Bản; kiểm soát Nam vĩ tuyến 38 Triều Tiên; phần còn lại của châu Á (<strong>Đông Nam Á, Nam Á, Tây Á</strong>) vẫn thuộc phạm vi ảnh hưởng truyền thống của phương Tây (<em>gây bất lợi trực tiếp cho Việt Nam 1945–1946</em>). Áo và Phần Lan trở thành nước trung lập.'
              ]
            },
            {
              html: '<strong>Hai giai đoạn tồn tại:</strong>',
              sub: [
                '<em>1945 – đầu thập niên 70:</em> Xác lập và phát triển với sự đối đầu căng thẳng. Mỹ phát động Chiến tranh lạnh (<strong>Thông điệp Tơ-ru-man, 3/1947</strong>). Kinh tế: Kế hoạch Mác-san (Mỹ, 1947) đối đầu Hội đồng tương trợ kinh tế <strong>SEV</strong> (Liên Xô, 1949). Quân sự: <strong>NATO (1949)</strong> đối đầu <strong>Vác-sa-va (1955)</strong>. Diễn ra các cuộc chiến tranh cục bộ (Triều Tiên 1950–1953, Đông Dương 1945–1954, Việt Nam 1954–1975) và khủng hoảng (Xuy-ê 1956, Béc-lin 1961, tên lửa Cu-ba 1962), nhưng Xô–Mỹ tránh xung đột quân sự trực tiếp để ngăn chiến tranh thế giới mới.',
                '<em>Đầu thập niên 70 – 1991:</em> Xói mòn và sụp đổ. Xuất hiện xu thế <strong>hòa hoãn Đông – Tây</strong> (1972 Xô–Mỹ gặp gỡ cấp cao, kí thỏa thuận hạn chế vũ khí chiến lược ABM, SALT-1). Tháng <strong>12/1989</strong> (đảo Man-ta): M. Goóc-ba-chốp và G. Bút-sơ tuyên bố chấm dứt Chiến tranh lạnh. Năm <strong>1991</strong>: Liên Xô tan rã → Trật tự hai cực I-an-ta hoàn toàn sụp đổ.'
              ]
            },
            '<strong>Nguyên nhân sụp đổ:</strong> Chạy đua vũ trang kéo dài tốn kém làm suy giảm kinh tế Xô–Mỹ; thắng lợi của phong trào giải phóng dân tộc (đột phá đầu tiên là <strong>cách mạng Trung Quốc 1949</strong>); sự thay đổi cán cân kinh tế với sự vươn lên của Tây Âu, Nhật Bản, các nước NICs; xu thế hòa hoãn, toàn cầu hóa và Cách mạng công nghiệp lần 3; sự khủng hoảng và tan rã của Liên Xô.',
            '<strong>Tác động sụp đổ:</strong> Hình thành xu thế <strong>đa cực</strong>; Mỹ suy giảm sức mạnh tương đối (không lập được trật tự đơn cực); mở ra chiều hướng giải quyết hòa bình các xung đột (Cam-pu-chia, Áp-ga-ni-xtan, Na-mi-bi-a...); gia tăng vai trò các cường quốc mới nổi (Trung Quốc, Ấn Độ, EU...); tác động đến vấn đề dân tộc, tôn giáo, bản sắc ở nhiều khu vực.'
          ]
        }
      ]
    },
    {
      id: 'bai-3',
      cat: 'cd1',
      groupTitle: 'Chủ đề 1: Thế giới trong và sau Chiến tranh lạnh',
      short: 'Bài 3',
      title: 'Bài 3. Trật tự thế giới sau Chiến tranh lạnh',
      practiceHref: '#gioi-han/3',
      practiceLabel: 'Luyện Bài 3',
      blocks: [
        {
          type: 'list',
          items: [
            '<strong>4 xu thế phát triển chính:</strong> (1) <strong>Xu thế đa cực</strong> (trạng thái địa–chính trị toàn cầu có nhiều trung tâm quyền lực chi phối, không có một cực thống trị tuyệt đối, rõ nét từ đầu thế kỉ XXI); (2) <strong>Lấy phát triển kinh tế làm trung tâm</strong> (kinh tế và khoa học – kĩ thuật quyết định sức mạnh tổng hợp quốc gia); (3) <strong>Đối thoại, hợp tác</strong> (thương lượng hòa bình, tránh xung đột trực tiếp để có môi trường ổn định phát triển kinh tế); (4) <strong>Toàn cầu hóa</strong> (4 biểu hiện: thương mại quốc tế phát triển mạnh; tác động lớn của công ty xuyên quốc gia; sáp nhập tập đoàn lớn; ra đời các tổ chức liên kết tài chính–thương mại quốc tế và khu vực như WTO, IMF, EU, ASEM, G20-1999).',
            '<strong>Các trung tâm quyền lực chính:</strong> <strong>Mỹ</strong> (vẫn là cường quốc số 1 nhưng suy giảm tương đối); <strong>Trung Quốc</strong> (vượt Nhật Bản năm 2010 thành nền kinh tế lớn thứ 2 thế giới); <strong>EU</strong> (liên kết khu vực chặt chẽ); <strong>Nhật Bản</strong>; <strong>Liên bang Nga</strong> (phục hồi mạnh về quân sự, KH-KT); <strong>Ấn Độ</strong> (cường quốc kinh tế, quân sự, KH-KT).',
            '<strong>Tác động đến Việt Nam:</strong> <em>Thời cơ:</em> Thu hút vốn đầu tư, tiếp thu thành tựu khoa học – công nghệ, mở rộng thị trường. <em>Thách thức:</em> Cạnh tranh gay gắt do trình độ sản xuất còn thấp, nguy cơ tụt hậu.'
          ]
        }
      ]
    },
    {
      id: 'bai-4',
      cat: 'cd2',
      groupTitle: 'Chủ đề 2: ASEAN – Những chặng đường lịch sử',
      short: 'Bài 4',
      title: 'Bài 4. Sự ra đời và phát triển của ASEAN',
      practiceHref: '#gioi-han/4',
      practiceLabel: 'Luyện Bài 4',
      blocks: [
        {
          type: 'list',
          items: [
            '<strong>Bối cảnh &amp; Thành lập:</strong> Nhu cầu hợp tác để cùng phát triển sau khi giành độc lập; muốn hạn chế ảnh hưởng của các cường quốc bên ngoài; tác động của xu thế liên kết khu vực (EEC). Tiền thân: <strong>ASA (1961</strong>: Ma-lai-xi-a, Thái Lan, Phi-líp-pin), <strong>MAPHILINDO (1963</strong>: Ma-lai-xi-a, Phi-líp-pin, In-đô-nê-xi-a), Thái Lan gửi dự thảo (1966). Ngày <strong>8/8/1967</strong>, tại Băng Cốc (Thái Lan), 5 nước sáng lập (<strong>In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po, Thái Lan</strong>) thông qua Tuyên bố Băng Cốc thành lập ASEAN.',
            '<strong>Mục đích thành lập:</strong> Thúc đẩy tăng trưởng kinh tế, tiến bộ xã hội, phát triển văn hóa; duy trì hòa bình, ổn định khu vực (tôn trọng công lí, luật pháp và Hiến chương LHQ); hợp tác, giúp đỡ lẫn nhau về kinh tế, xã hội, văn hóa, khoa học–kĩ thuật, hành chính.',
            '<strong>Mở rộng thành viên (ASEAN 5 → ASEAN 10):</strong> 1984 (Bru-nây – thứ 6, gia nhập trong Chiến tranh lạnh); <strong>1995 (Việt Nam – thứ 7</strong>, đánh dấu bước phát triển của quá trình hòa giải, hòa nhập Đông Nam Á); 1997 (Lào, Mi-an-ma – thứ 8, 9); <strong>1999 (Cam-pu-chia – thứ 10)</strong>. <em>Lý do mở rộng lâu dài:</em> Tác động của Chiến tranh lạnh, vấn đề Cam-pu-chia (gây căng thẳng VN–ASEAN giai đoạn 1979–1991), thời gian giành độc lập không đồng đều.'
          ]
        },
        {
          type: 'table',
          caption: 'Các giai đoạn phát triển của ASEAN (1967 – nay)',
          headers: ['Giai đoạn', 'Đặc điểm chính & Sự kiện bước ngoặt'],
          rows: [
            ['<strong>1967 – 1976</strong>', 'Thành lập, xây dựng nền móng, chú trọng chính trị – an ninh (hợp tác còn lỏng lẻo). Cơ chế cao nhất: Hội nghị Bộ trưởng Ngoại giao. Tuyên bố ZOPFAN (1971 – khu vực hòa bình, tự do, trung lập). <strong>Bước ngoặt khởi sắc: Hiệp ước Ba-li (2/1976).</strong>'],
            ['<strong>1976 – 1999</strong>', 'Thiết lập quan hệ chính trị ổn định, mở rộng thành viên (5 → 10 nước), giải quyết vấn đề Cam-pu-chia. Cơ chế cao nhất chuyển sang <strong>Hội nghị Thượng đỉnh</strong>. Kí thỏa thuận AFTA (1992), lập Diễn đàn khu vực ARF (1994).'],
            ['<strong>1999 – 2015</strong>', 'Hoàn thiện cơ cấu tổ chức, tăng cường hợp tác nội khối và quốc tế, chuẩn bị thành lập Cộng đồng ASEAN. Ra <strong>Tuyên bố Ba-li II (2003)</strong>, thông qua <strong>Hiến chương ASEAN (2007)</strong> – cơ sở pháp lý xây dựng Cộng đồng.'],
            ['<strong>2015 – nay</strong>', 'Cộng đồng ASEAN chính thức thành lập (2015) với 3 trụ cột; đẩy mạnh hợp tác đối thoại với bên ngoài; thông qua Tầm nhìn 2025 (2015/2016) và <strong>Tuyên bố Hà Nội (Hội nghị cấp cao 37, 11/2020)</strong> về Tầm nhìn sau 2025.']
          ]
        }
      ]
    },
    {
      id: 'bai-5',
      cat: 'cd2',
      groupTitle: 'Chủ đề 2: ASEAN – Những chặng đường lịch sử',
      short: 'Bài 5',
      title: 'Bài 5. Cộng đồng ASEAN: Từ ý tưởng đến hiện thực',
      practiceHref: '#gioi-han/5',
      practiceLabel: 'Luyện Bài 5',
      blocks: [
        {
          type: 'list',
          items: [
            '<strong>Lộ trình hình thành:</strong> Ý tưởng manh nha từ <strong>Tuyên bố Băng Cốc (1967)</strong>; chính thức khẳng định tại Hội nghị cấp cao không chính thức ở Ma-lai-xi-a (<strong>1997</strong> – thông qua <em>Tầm nhìn ASEAN 2020</em>); quyết định lập Cộng đồng vào 2020 (2003) rồi rút ngắn còn 2015 (2007); thông qua <em>Lộ trình xây dựng Cộng đồng ASEAN 2009–2015</em> tại Hội nghị cấp cao 14 (Thái Lan, 2009); kí <strong>Tuyên bố Cua-la Lăm-pơ (22/11/2015)</strong> và chính thức có hiệu lực từ <strong>31/12/2015</strong>.',
            '<strong>Mục tiêu tổng quát:</strong> Xây dựng tổ chức hợp tác liên chính phủ có liên kết sâu rộng hơn, ràng buộc hơn dựa trên cơ sở pháp lý là <strong>Hiến chương ASEAN</strong>, hoạt động theo nguyên tắc <strong>đồng thuận</strong> (khác EU nhất thể hóa).',
            '<strong>Triển vọng &amp; Thách thức:</strong> <em>Triển vọng:</em> Khu vực phát triển năng động, hoàn thiện thể chế, vị thế quốc tế ngày càng cao, quan hệ rộng mở với đối tác ngoài khu vực. <em>Thách thức nội khối:</em> Đa dạng chế độ chính trị, chênh lệch trình độ phát triển kinh tế, tương đồng ngành nghề gây cạnh tranh xuất khẩu. <em>Thách thức ngoại khối &amp; phi truyền thống:</em> Cạnh tranh chiến lược nước lớn, vấn đề Biển Đông, biến đổi khí hậu, ô nhiễm môi trường, dịch bệnh, tội phạm xuyên quốc gia.'
          ]
        },
        {
          type: 'table',
          caption: '3 trụ cột của Cộng đồng ASEAN',
          headers: ['3 Trụ cột ASEAN', 'Mục tiêu & Nội dung cốt lõi'],
          rows: [
            ['<strong>Chính trị – An ninh (APSC)</strong>', 'Khuôn khổ hợp tác toàn diện nhằm tạo môi trường hòa bình, ổn định ở Đông Nam Á. Tính chất <strong>phi quân sự</strong> (không phải liên minh quân sự); tôn trọng nguyên tắc đồng thuận, không can thiệp nội bộ, không sử dụng hoặc đe dọa sử dụng vũ lực.'],
            ['<strong>Kinh tế (AEC)</strong>', 'Xây dựng ASEAN thành một <strong>thị trường và nền tảng sản xuất thống nhất</strong> (lưu chuyển tự do hàng hóa, dịch vụ, đầu tư, vốn và lao động có tay nghề; <em>không phát hành đồng tiền chung</em>). Thúc đẩy cạnh tranh, bảo vệ sở hữu trí tuệ, phát triển hạ tầng.'],
            ['<strong>Văn hóa – Xã hội (ASCC)</strong>', 'Lấy <strong>con người làm trung tâm</strong>, có trách nhiệm xã hội, tạo dựng bản sắc chung. <em>6 nội dung Kế hoạch tổng thể:</em> (1) Phát triển con người; (2) Phúc lợi và bảo hiểm xã hội; (3) Các quyền và bình đẳng xã hội; (4) Bảo đảm bền vững môi trường; (5) Tạo dựng bản sắc ASEAN; (6) Thu hẹp khoảng cách phát triển.']
          ]
        }
      ]
    },
    {
      id: 'bai-6',
      cat: 'cd3',
      groupTitle: 'Chủ đề 3: Cách mạng tháng Tám, Chiến tranh giải phóng dân tộc & Bảo vệ Tổ quốc (1945 – nay)',
      short: 'Bài 6',
      title: 'Bài 6. Cách mạng tháng Tám năm 1945',
      practiceHref: '#gioi-han/6',
      practiceLabel: 'Luyện Bài 6',
      blocks: [
        {
          type: 'list',
          items: [
            '<strong>Thời cơ "ngàn năm có một":</strong> Tồn tại từ khi <strong>Nhật hoàng tuyên bố đầu hàng Đồng minh (15/8/1945)</strong> đến <strong>trước khi quân Đồng minh vào Đông Dương</strong> giải giáp quân Nhật. Thời cơ đan xen nguy cơ (quân Đồng minh sắp vào, Pháp mưu toan trở lại, tay sai ngóc đầu dậy).',
            {
              html: '<strong>Diễn biến cốt lõi:</strong>',
              sub: [
                '<strong>13/8/1945:</strong> Trung ương Đảng và Tổng bộ Việt Minh lập Ủy ban Khởi nghĩa toàn quốc, ban bố <strong>Quân lệnh số 1</strong> (phát lệnh Tổng khởi nghĩa).',
                '<strong>14–15/8/1945:</strong> Hội nghị toàn quốc của Đảng (Tân Trào) thông qua kế hoạch lãnh đạo Tổng khởi nghĩa; nhiều xã, huyện ở đồng bằng sông Hồng, Thanh Hóa, Nghệ An, Hà Tĩnh chủ động khởi nghĩa thắng lợi.',
                '<strong>16–17/8/1945:</strong> Đại hội Quốc dân (Tân Trào) tán thành chủ trương Tổng khởi nghĩa, thông qua 10 chính sách Việt Minh, cử Ủy ban Dân tộc Giải phóng Việt Nam do Hồ Chí Minh làm Chủ tịch (tiền thân Chính phủ lâm thời). Chiều 16/8, Võ Nguyên Giáp chỉ huy Giải phóng quân tiến về giải phóng thị xã <strong>Thái Nguyên</strong>.',
                '<strong>18/8/1945:</strong> 4 tỉnh giành chính quyền ở tỉnh lị sớm nhất: <strong>Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam</strong>.',
                '<strong>19/8 (Hà Nội), 23/8 (Huế), 25/8 (Sài Gòn):</strong> Đánh chiếm cơ quan đầu não kẻ thù, tác động quyết định đến cả nước.',
                '<strong>28/8/1945:</strong> 2 tỉnh cuối cùng (Đồng Nai Thượng, Hà Tiên). <strong>30/8/1945:</strong> Vua Bảo Đại thoái vị (chế độ phong kiến sụp đổ, thể hiện tính nhân văn). <strong>2/9/1945:</strong> Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa (nhà nước công nông đầu tiên ở Đông Nam Á).'
              ]
            },
            '<strong>Nguyên nhân thắng lợi:</strong> <em>Chủ quan (4 ý):</em> Sự lãnh đạo đúng đắn của Đảng Cộng sản Đông Dương đứng đầu là Hồ Chí Minh (<em>quyết định</em>); truyền thống yêu nước, đoàn kết toàn dân (Mặt trận Việt Minh); sự chủ động linh hoạt của các cấp bộ Đảng; chuẩn bị chu đáo suốt 15 năm (<em>bác bỏ luận điệu "ăn may"</em>). <em>Khách quan:</em> Chiến thắng của Hồng quân Liên Xô và quân Đồng minh chống phát xít.',
            '<strong>Đặc điểm, Nghệ thuật &amp; So sánh:</strong> Cách mạng giải phóng dân tộc điển hình, có tính dân chủ và tính nhân dân sâu sắc; sử dụng bạo lực cách mạng (<strong>lực lượng chính trị giữ vai trò quyết định</strong>, lực lượng vũ trang làm xung kích hỗ trợ); kết hợp khởi nghĩa ở cả nông thôn và thành thị. <em>Điểm giống Cách mạng tháng Mười Nga (1917):</em> Đưa nhân dân lao động làm chủ đất nước, chịu tác động của chiến tranh thế giới.',
            '<strong>Ý nghĩa:</strong> Lật đổ Pháp–Nhật và chế độ quân chủ; mở ra kỉ nguyên độc lập, tự do, nhân dân làm chủ; Đảng Cộng sản Đông Dương từ bí mật trở thành đảng cầm quyền; góp phần đánh bại phát xít, chọc thủng khâu yếu nhất hệ thống thuộc địa và cổ vũ phong trào giải phóng dân tộc thế giới.'
          ]
        }
      ]
    },
    {
      id: 'bai-7',
      cat: 'cd3',
      groupTitle: 'Chủ đề 3: Cách mạng tháng Tám, Chiến tranh giải phóng dân tộc & Bảo vệ Tổ quốc (1945 – nay)',
      short: 'Bài 7',
      title: 'Bài 7. Cuộc kháng chiến chống thực dân Pháp (1945 – 1954)',
      practiceHref: '#gioi-han/7',
      practiceLabel: 'Luyện Bài 7',
      blocks: [
        {
          type: 'list',
          items: [
            '<strong>Bối cảnh &amp; Mở đầu:</strong> Sau 2/9/1945, thuận lợi cơ bản là nhân dân làm chủ, có Đảng lãnh đạo; khó khăn "ngàn cân treo sợi tóc" (nạn đói, nạn dốt, tài chính kiệt quệ, giặc ngoại xâm: quân Anh vào Nam vĩ tuyến 16, quân Trung Hoa Dân quốc vào Bắc vĩ tuyến 16, và nội phản). Ta giải quyết khó khăn bằng "Nhường cơm sẻ áo", "Tuần lễ vàng", Nha Bình dân học vụ. Đêm 22 rạng <strong>23/9/1945</strong>, Pháp đánh úp trụ sở UBND Nam Bộ → mở đầu xâm lược lần 2; cả nước dấy lên phong trào "Nam tiến" chi viện. Sau khi nhân nhượng tối đa (<strong>Hiệp định Sơ bộ 6/3/1946</strong> đuổi 20 vạn quân Trung Hoa Dân quốc, <strong>Tạm ước 14/9/1946</strong>), Pháp gửi tối hậu thư (18/12/1946) → đêm <strong>19/12/1946</strong>, Đảng phát động <strong>Toàn quốc kháng chiến</strong> với đường lối: <em>toàn dân, toàn diện, trường kì, tự lực cánh sinh và tranh thủ ủng hộ quốc tế</em>.'
          ]
        },
        {
          type: 'table',
          caption: 'Các thắng lợi và mốc chiến lược (1946 – 1954)',
          headers: ['Thắng lợi / Mốc', 'Bối cảnh / Mục tiêu', 'Ý nghĩa chiến lược (Hay ra thi)'],
          rows: [
            ['<strong>Đô thị phía Bắc vĩ tuyến 16 (12/1946–2/1947)</strong>', 'Giam chân quân Pháp tại Hà Nội và các đô thị để rút cơ quan đầu não và lực lượng lên chiến khu Việt Bắc.', '<strong>Bước đầu</strong> làm phá sản kế hoạch "đánh nhanh, thắng nhanh"; tạo điều kiện đưa cả nước vào kháng chiến lâu dài.'],
            ['<strong>Việt Bắc thu–đông 1947</strong>', 'Chiến dịch <strong>phản công lớn đầu tiên</strong> (Đoan Hùng, Khe Lau, Chợ Mới, Chợ Đồn) đập tan cuộc tấn công Việt Bắc.', 'Bảo vệ an toàn cơ quan đầu não; làm phá sản <strong>hoàn toàn</strong> kế hoạch "đánh nhanh, thắng nhanh", buộc Pháp chuyển sang đánh lâu dài.'],
            ['<strong>Biên giới thu–đông 1950</strong>', 'Chiến dịch <strong>tiến công lớn đầu tiên</strong> (trận mở màn Đông Khê, đánh trên đường số 4) phá kế hoạch Rơ-ve.', 'Khai thông biên giới Việt–Trung (nối với Liên Xô, Trung Quốc và phe XHCN); giành <strong>thế chủ động trên chiến trường chính Bắc Bộ</strong>.'],
            ['<strong>Hậu phương 1951–1953</strong>', 'Pháp thực hiện kế hoạch Đờ Lát đơ Tát-xi-nhi. <strong>Đại hội II (2/1951, Chiêm Hóa–Tuyên Quang)</strong> đưa Đảng ra công khai (Đảng Lao động Việt Nam), tách 3 Đảng riêng cho 3 nước Đông Dương.', 'Lập Mặt trận Liên Việt và <strong>Liên minh nhân dân Việt–Miên–Lào (3/1951)</strong>; Đại hội Chiến sĩ thi đua lần I (5/1952 – 7 anh hùng); mở các chiến dịch Trung du, Hòa Bình, Tây Bắc, Thượng Lào; kinh tế (2,7 triệu tấn thóc, 5 đợt giảm tô, 1 đợt CCRĐ); văn hóa (Cải cách giáo dục lần 1, xóa mù chữ 14 triệu người).'],
            ['<strong>Đông–Xuân 1953–1954</strong>', 'Phương châm "Tích cực, chủ động, cơ động, linh hoạt"; đánh vào hướng chiến lược quan trọng nhưng địch tương đối yếu (Lai Châu, Trung–Thượng Lào, Bắc Tây Nguyên).', 'Điều địch để đánh địch, buộc Pháp phân tán lực lượng, làm phá sản <strong>bước đầu</strong> kế hoạch Na-va ("kết thúc chiến tranh trong danh dự").'],
            ['<strong>Điện Biên Phủ (13/3–7/5/1954)</strong>', 'Đánh vào tập đoàn cứ điểm <strong>mạnh nhất của Pháp</strong> ở Đông Dương qua 3 đợt (Đợt 1: Him Lam, Độc Lập, Bản Kéo; Đợt 2: đông phân khu Trung tâm, sân bay Mường Thanh; Đợt 3: tổng công kích, 7/5 bắt sống Đờ Ca-xtơ-ri).', 'Loại 16.200 địch; phá sản <strong>hoàn toàn</strong> kế hoạch Na-va; giáng đòn quyết định vào ý chí xâm lược của Pháp; tạo điều kiện kí <strong>Hiệp định Giơ-ne-vơ (1954)</strong> chấm dứt chiến tranh.']
          ]
        },
        {
          type: 'paragraph',
          html: '<strong>Nguyên nhân &amp; Ý nghĩa (1945–1954):</strong> <em>Nguyên nhân quyết định:</em> Sự lãnh đạo sáng suốt của Đảng, đứng đầu là Chủ tịch Hồ Chí Minh; có hậu phương vững chắc, 3 thứ quân lớn mạnh; <em>khách quan:</em> đoàn kết 3 nước Đông Dương, giúp đỡ của Trung Quốc, Liên Xô và nhân dân Pháp tiến bộ. <em>Ý nghĩa:</em> Chấm dứt gần 1 thế kỉ thống trị của Pháp; <strong>miền Bắc hoàn toàn giải phóng</strong>, chuyển sang cách mạng XHCN làm cơ sở giải phóng miền Nam; mở đầu sự sụp đổ của chủ nghĩa thực dân kiểu cũ (cổ vũ 17 nước châu Phi độc lập năm 1960).'
        }
      ]
    },
    {
      id: 'bai-8',
      cat: 'cd3',
      groupTitle: 'Chủ đề 3: Cách mạng tháng Tám, Chiến tranh giải phóng dân tộc & Bảo vệ Tổ quốc (1945 – nay)',
      short: 'Bài 8',
      title: 'Bài 8. Cuộc kháng chiến chống Mỹ, cứu nước (1954 – 1975)',
      practiceHref: '#gioi-han/8',
      practiceLabel: 'Luyện Bài 8',
      blocks: [
        {
          type: 'list',
          items: [
            '<strong>Đặc điểm lớn nhất:</strong> Đất nước tạm thời bị chia cắt làm 2 miền với 2 chế độ chính trị khác nhau → Một Đảng lãnh đạo đồng thời <strong>2 nhiệm vụ chiến lược</strong>: Cách mạng XHCN ở miền Bắc (vai trò <em>quyết định nhất</em> với cả nước – hậu phương lớn) và Cách mạng dân tộc dân chủ nhân dân ở miền Nam (vai trò <em>quyết định trực tiếp</em> giải phóng miền Nam) – xác định rõ tại <strong>Đại hội III (9/1960)</strong>.'
          ]
        },
        {
          type: 'table',
          caption: 'Diễn biến kháng chiến chống Mỹ theo giai đoạn (1954 – 1975)',
          headers: ['Giai đoạn', 'Miền Bắc (Hậu phương)', 'Miền Nam (Tiền tuyến & Chiến lược của Mỹ)'],
          rows: [
            [
              '<strong>1954 – 1960</strong>',
              'Hoàn thành cải cách ruộng đất (1954–1956: 6 đợt giảm tô, 4 đợt CCRĐ), khôi phục kinh tế; cải tạo quan hệ sản xuất (1958–1960: khâu chính là <strong>hợp tác hóa nông nghiệp</strong>, trọng tâm phát triển kinh tế quốc doanh).',
              '1954–1958: Đấu tranh chính trị hòa bình đòi thi hành Hiệp định Giơ-ne-vơ. <strong>Nghị quyết 15 (1/1959)</strong> cho phép dùng bạo lực cách mạng → <strong>Phong trào Đồng khởi (1959–1960)</strong> (Vĩnh Thạnh, Bác Ái, Trà Bồng → tiêu biểu Bến Tre; lập Ủy ban nhân dân tự quản), phá "Chiến tranh đơn phương", chuyển cách mạng miền Nam từ thế giữ gìn lực lượng sang <strong>thế tiến công</strong>; ra đời Mặt trận Dân tộc giải phóng miền Nam (20/12/1960).'
            ],
            [
              '<strong>1961 – 1965</strong>',
              'Thực hiện Kế hoạch Nhà nước 5 năm lần thứ nhất (bước đầu xây dựng cơ sở vật chất CNXH) và đẩy mạnh chi viện miền Nam qua đường Hồ Chí Minh.',
              'Chống <strong>"Chiến tranh đặc biệt"</strong> (quân đội Sài Gòn + cố vấn Mỹ; kế hoạch Xta-lây Tay-lo, Giôn-xơn Mác-na-ma-ra; lập MACV; "ấp chiến lược" là xương sống; trực thăng vận, thiết xa vận). Ta lập Trung ương Cục miền Nam (1/1961), Quân Giải phóng miền Nam (2/1961); đánh 3 vùng chiến lược, 3 mũi giáp công; đấu tranh chính trị đô thị (Phật giáo, "đội quân tóc dài"). Thắng lợi: <strong>Ấp Bắc (1963)</strong> mở khả năng đánh bại; <strong>Bình Giã (1964)</strong> phá sản cơ bản; An Lão, Ba Gia, Đồng Xoài (1965) phá sản hoàn toàn.'
            ],
            [
              '<strong>1965 – 1968</strong>',
              'Vừa chiến đấu chống chiến tranh phá hoại lần 1 của Mỹ (cớ: Sự kiện Vịnh Bắc Bộ 5/8/1964; bắn rơi 3.243 máy bay, 143 tàu chiến), vừa sản xuất và chi viện ("Thóc không thiếu một cân, quân không thiếu một người").',
              'Chống <strong>"Chiến tranh cục bộ"</strong> (quân viễn chinh Mỹ là chủ yếu + quân đồng minh + quân Sài Gòn; hành quân "tìm diệt" và "bình định" trong 2 mùa khô 65–66, 66–67). Thắng lợi: Núi Thành (5/1965), <strong>Vạn Tường (8/1965)</strong> là "Ấp Bắc" với quân Mỹ; năm 1967 nâng ngoại giao thành mặt trận; <strong>Xuân Mậu Thân 1968</strong> (mở màn đêm giao thừa) mở bước ngoặt, buộc Mỹ tuyên bố "phi Mỹ hóa", ngừng ném bom miền Bắc, đàm phán ở Pa-ri.'
            ],
            [
              '<strong>1969 – 1973</strong>',
              'Chống chiến tranh phá hoại lần 2 (16/4/1972). Thắng lợi <strong>"Điện Biên Phủ trên không" (18–29/12/1972, đánh bại B-52)</strong> buộc Mỹ ngừng phá hoại (15/1/1973) và kí <strong>Hiệp định Pa-ri (27/1/1973)</strong>.',
              'Chống <strong>"Việt Nam hóa chiến tranh"</strong> (quân đội Sài Gòn + hỏa lực, không quân, hậu cần Mỹ; mở rộng "Đông Dương hóa"; Mỹ thỏa hiệp Trung Quốc, hòa hoãn Liên Xô năm 1972). 6/6/1969: Chính phủ Cách mạng lâm thời ra đời; 4/1970: Hội nghị cấp cao 3 nước Đông Dương. Quân sự: đánh bại địch ở Cam-pu-chia (1970), Lam Sơn 719 – Đường 9 Nam Lào (1971), Cánh đồng Chum (1972); <strong>Tiến công chiến lược 1972</strong> (Quảng Trị, Tây Nguyên, Đông Nam Bộ) buộc Mỹ "Mỹ hóa" trở lại.'
            ],
            [
              '<strong>1973 – 1975</strong>',
              'Cơ bản khôi phục kinh tế (1974), dốc sức chi viện gần 20 vạn bộ đội (73–74) và 57.000 bộ đội (đầu 1975) cho tiền tuyến giải phóng miền Nam.',
              '<strong>Nghị quyết 21 (7/1973)</strong> tiếp tục con đường bạo lực cách mạng chống "bình định–lấn chiếm". Chiến thắng <strong>Đường 14 – Phước Long (6/1/1975)</strong> (trận trinh sát chiến lược). Kế hoạch giải phóng miền Nam trong 2 năm 1975–1976 (linh hoạt: nếu thời cơ đến lập tức giải phóng trong 1975). <strong>Tổng tiến công Xuân 1975</strong> qua 3 chiến dịch: <strong>Tây Nguyên</strong> (4–24/3, trận then chốt Buôn Ma Thuột → chuyển sang tổng tiến công) → <strong>Huế – Đà Nẵng</strong> (21–29/3) → <strong>Hồ Chí Minh (26–30/4/1975)</strong> (phương châm: <em>Thần tốc, táo bạo, bất ngờ, chắc thắng</em>; 11h30 ngày 30/4 cắm cờ Dinh Độc Lập; 2/5 giải phóng Châu Đốc – tỉnh cuối cùng).'
            ]
          ]
        },
        {
          type: 'paragraph',
          html: '<strong>Ý nghĩa lịch sử (1954–1975):</strong> Kết thúc 21 năm chống Mỹ và 30 năm chiến tranh giải phóng dân tộc (1945–1975); hoàn thành cách mạng dân tộc dân chủ nhân dân trong cả nước; <strong>mở ra kỉ nguyên đất nước độc lập, thống nhất, đi lên CNXH</strong>; là sự kiện có tầm quan trọng quốc tế to lớn và tính thời đại sâu sắc.'
        },
        {
          type: 'table',
          caption: 'Tổng kết 1945–1975 · Quy luật chuyển hóa thế và lực (Dùng cho câu hỏi vận dụng)',
          headers: ['Cuộc cách mạng / kháng chiến', 'Quy luật chuyển hóa thế và lực (Dùng cho câu hỏi vận dụng)'],
          rows: [
            ['<strong>Cách mạng tháng Tám (1945)</strong>', 'Chuẩn bị 15 năm (chủ quan) + Nhật đầu hàng (khách quan) → Chớp thời cơ giành chính quyền nhanh, ít đổ máu bằng lực lượng <strong>chính trị quyết định</strong>, vũ trang xung kích.'],
            ['<strong>Kháng chiến chống Pháp (1945–1954)</strong>', 'Đường lối toàn dân, toàn diện, trường kì → Giam chân (Đô thị 46–47) → Phản công (Việt Bắc 47) → Giành chủ động (Biên giới 50) → Điều địch (Đông–Xuân 53–54) → Quyết chiến (Điện Biên Phủ 54).'],
            ['<strong>Kháng chiến chống Mỹ (1954–1975)</strong>', 'Bắc xây dựng CNXH (hậu phương lớn) + Nam đánh bại từng chiến lược của Mỹ (Đơn phương → Đặc biệt → Cục bộ → Việt Nam hóa) → Đánh cho "Mỹ cút" (Pa-ri 1973) → Đánh cho "Ngụy nhào" (Xuân 1975).']
          ]
        }
      ]
    },
    {
      id: 'bai-9',
      cat: 'cd3',
      groupTitle: 'Chủ đề 3: Cách mạng tháng Tám, Chiến tranh giải phóng dân tộc & Bảo vệ Tổ quốc (1945 – nay)',
      short: 'Bài 9',
      title: 'Bài 9. Đấu tranh bảo vệ Tổ quốc (từ sau 4/1975 đến nay) & Bài học lịch sử',
      practiceHref: '#gioi-han/9',
      practiceLabel: 'Luyện Bài 9',
      blocks: [
        {
          type: 'list',
          items: [
            '<strong>Bối cảnh sau 4/1975:</strong> <em>Thuận lợi:</em> Đất nước độc lập, thống nhất, đi lên CNXH (điều kiện cơ bản phát huy sức mạnh toàn diện); xu thế hòa hoãn Đông–Tây tiếp diễn. <em>Khó khăn:</em> Hậu quả chiến tranh nặng nề, Mỹ bao vây cấm vận, quan hệ với Trung Quốc và Cam-pu-chia bất ổn.',
            '<strong>Biên giới Tây Nam (1975–1979):</strong> Tập đoàn diệt chủng Pôn Pốt (Khơ-me Đỏ) xâm phạm đảo Phú Quốc, Thổ Chu, biên giới Hà Tiên đến Tây Ninh (22/12/1978 huy động 19 sư đoàn đánh Tây Ninh). Quân dân ta phản công tự vệ và theo yêu cầu của Mặt trận Đoàn kết dân tộc cứu nước Cam-pu-chia, giúp bạn lật đổ chế độ diệt chủng (giải phóng Phnôm Pênh ngày <strong>7/1/1979</strong>) → <em>làm tròn nghĩa vụ quốc tế</em>.',
            '<strong>Biên giới phía Bắc (1979–1989):</strong> Ngày <strong>17/2/1979</strong>, Trung Quốc điều 32 sư đoàn tấn công dọc biên giới 6 tỉnh từ Móng Cái (Quảng Ninh) đến Phong Thổ (Lai Châu) với thủ đoạn "đánh nhanh thắng nhanh". Quân dân ta chiến đấu kiên cường, buộc Trung Quốc rút quân (5–18/3/1979). Giai đoạn <strong>1984–1989</strong>, chiến trường ác liệt nhất là <strong>Vị Xuyên</strong> (Hà Giang).',
            '<strong>Chủ quyền Biển Đông:</strong> Ra Tuyên bố về lãnh hải, vùng tiếp giáp, vùng đặc quyền kinh tế và thềm lục địa (<strong>12/5/1977</strong>); thành lập huyện đảo <strong>Hoàng Sa</strong> (Đà Nẵng) và <strong>Trường Sa</strong> (Khánh Hòa) năm <strong>1982</strong> (năm 2007 lập thị trấn Trường Sa, xã Song Tử Tây, Sinh Tồn); trận chiến anh dũng bảo vệ đảo <strong>Gạc Ma, Cô Lin, Len Đao (1988)</strong>; phê chuẩn Công ước Luật Biển <strong>UNCLOS 1982</strong> (năm <strong>1994</strong>); kí kết <strong>DOC (2002)</strong> giữa ASEAN và Trung Quốc; phản đối Trung Quốc lập TP Tam Sa (2012) và đấu tranh buộc rút giàn khoan <strong>Hải Dương-981 (5–7/2014)</strong>. Chủ trương nhất quán: Giải quyết tranh chấp bằng <strong>biện pháp hòa bình, tuân thủ luật pháp quốc tế</strong>.',
            '<strong>Tính chất &amp; 4 bài học lịch sử xuyên suốt (1945 – nay):</strong> Tính chất cuộc đấu tranh sau 1975 là <strong>tự vệ, chính nghĩa</strong>. 4 bài học: (1) Phát huy tinh thần yêu nước; (2) <strong>Củng cố, tăng cường khối đại đoàn kết dân tộc</strong> (nguồn sức mạnh, nhân tố quyết định – hiện nay qua Mặt trận Tổ quốc Việt Nam); (3) <strong>Kết hợp sức mạnh dân tộc với sức mạnh thời đại</strong> (sức mạnh dân tộc quyết định); (4) Phát triển, sáng tạo nghệ thuật lãnh đạo và nghệ thuật quân sự (chiến tranh nhân dân, 3 thứ quân, 3 mũi giáp công, phối hợp mặt trận chính diện và sau lưng địch).'
          ]
        }
      ]
    },
    {
      id: 'phan-4',
      cat: 'p4',
      groupTitle: 'Phần 4: Ma trận "Bẫy trắc nghiệm" & Phân biệt nhanh',
      short: 'Bẫy đề',
      title: 'Phần 4. Ma trận "Bẫy trắc nghiệm" & Phân biệt nhanh (hay sai nhất)',
      practiceHref: '#de-thi',
      practiceLabel: 'Làm 30 đề cuối kì',
      blocks: [
        {
          type: 'table',
          caption: '7 cặp khái niệm dễ nhầm trong đề trắc nghiệm',
          headers: ['Cặp khái niệm dễ nhầm', 'Bẫy thường gặp trong đề thi', 'Từ khóa chốt đáp án đúng'],
          rows: [
            ['<strong>Mục tiêu vs. Nguyên tắc LHQ</strong>', 'Nhầm "duy trì hòa bình" là nguyên tắc hoặc "bình đẳng chủ quyền" là mục tiêu.', '<strong>Mục tiêu</strong> = đích đến (<em>duy trì hòa bình, hữu nghị, hợp tác</em>). <strong>Nguyên tắc</strong> = cách làm (<em>bình đẳng, tôn trọng, hòa bình, không can thiệp</em>).'],
            ['<strong>Cộng đồng ASEAN vs. EU</strong>', 'Chọn ASEAN "nhất thể hóa", "có đồng tiền chung", "bỏ phiếu theo đa số", "liên minh quân sự".', 'ASEAN là tổ chức <strong>liên chính phủ</strong>, hoạt động theo nguyên tắc <strong>đồng thuận</strong>, tính chất <strong>phi quân sự</strong>.'],
            ['<strong>Việt Bắc (1947) vs. Biên giới (1950)</strong>', 'Nhầm loại hình chiến dịch và thời điểm giành thế chủ động trên chiến trường chính.', '<strong>Việt Bắc 1947:</strong> Phản công, phá hoàn toàn "đánh nhanh thắng nhanh". <strong>Biên giới 1950:</strong> Tiến công, giành thế chủ động ở Bắc Bộ.'],
            ['<strong>Đông–Xuân 1953–1954 vs. Điện Biên Phủ 1954</strong>', 'Nhầm hướng tiến công và mức độ phá sản của kế hoạch Na-va.', '<strong>Đông–Xuân:</strong> Đánh nơi địch <em>tương đối yếu</em>, phá sản <em>bước đầu</em> Na-va. <strong>Điện Biên Phủ:</strong> Đánh nơi <em>mạnh nhất</em>, phá sản <em>hoàn toàn</em> Na-va.'],
            ['<strong>Chiến tranh đặc biệt vs. Việt Nam hóa</strong>', 'Cả hai đều dùng quân đội Sài Gòn + cố vấn Mỹ, dễ nhầm điểm khác biệt.', '<strong>Việt Nam hóa (1969–1973)</strong> có thêm sự phối hợp <em>hỏa lực, không quân, hậu cần Mỹ</em> và mở rộng sang toàn Đông Dương.'],
            ['<strong>Điện Biên Phủ 1954 vs. Hồ Chí Minh 1975</strong>', 'Nhầm phương châm tác chiến và hình thức tiến công.', 'Cả hai là trận <strong>quyết chiến chiến lược</strong>. Khác: <strong>ĐBP</strong> ("Đánh chắc, tiến chắc", tiến công quân sự); <strong>HCM</strong> ("Thần tốc, táo bạo...", kết hợp tiến công quân sự + nổi dậy của quần chúng).'],
            ['<strong>Nghị quyết 15 (1959) vs. Nghị quyết 21 (1973)</strong>', 'Nhầm bối cảnh hoặc điểm tương đồng cốt lõi giữa hai nghị quyết.', 'Điểm giống nhau cơ bản: Đều khẳng định tiếp tục con đường <strong>bạo lực cách mạng</strong> ở miền Nam.']
          ]
        },
        {
          type: 'table',
          caption: 'Tổng hợp 3 mặt trận bảo vệ Tổ quốc sau năm 1975',
          headers: ['Mặt trận sau 1975', 'Diễn biến & Mốc cốt lõi', 'Tính chất & Ý nghĩa trọng tâm'],
          rows: [
            ['<strong>Biên giới Tây Nam (1975–1979)</strong>', 'Tập đoàn Pôn Pốt xâm phạm Phú Quốc, Thổ Chu, tấn công Tây Ninh (22/12/1978). Ta phản công và giúp Cam-pu-chia giải phóng Phnôm Pênh (7/1/1979).', 'Tự vệ chính nghĩa; bảo vệ chủ quyền lãnh thổ và <strong>làm tròn nghĩa vụ quốc tế</strong> với nhân dân Cam-pu-chia.'],
            ['<strong>Biên giới phía Bắc (1979–1989)</strong>', '17/2/1979, Trung Quốc điều 32 sư đoàn tấn công 6 tỉnh biên giới (Móng Cái đến Phong Thổ) → Rút quân (5–18/3/1979). Giai đoạn 1984–1989 ác liệt tại Vị Xuyên (Hà Giang).', 'Tự vệ chính nghĩa; bảo vệ vững chắc chủ quyền, toàn vẹn lãnh thổ biên giới phía Bắc.'],
            ['<strong>Chủ quyền Biển Đông (1975–nay)</strong>', 'Tuyên bố 1977; lập huyện đảo Hoàng Sa, Trường Sa (1982); bảo vệ Gạc Ma, Cô Lin (1988); phê chuẩn UNCLOS 1982 (1994); kí DOC (2002); đấu tranh vụ giàn khoan Hải Dương-981 (2014).', 'Kiên quyết, kiên trì giải quyết tranh chấp bằng <strong>biện pháp hòa bình, tuân thủ luật pháp quốc tế</strong>.']
          ]
        }
      ]
    }
  ];

  const ui = { tab: 'all', search: '', quiz: false };

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function stripHtml(html) {
    return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  }
  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim();
  }
  function ico(name) {
    const p = {
      left: '<path d="M15 18l-6-6 6-6"/>',
      right: '<path d="M9 18l6-6-6-6"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
      book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
      eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
      eyeOff: '<path d="M17.9 17.9A10.7 10.7 0 0 1 12 19c-6.4 0-10-7-10-7a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A9.1 9.1 0 0 1 12 4c6.4 0 10 7 10 7a18.5 18.5 0 0 1-2.2 3.2M1 1l22 22"/>',
      print: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>'
    };
    return `<svg class="tt-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p[name] || ''}</svg>`;
  }

  function sectionHay(sec) {
    let txt = sec.groupTitle + ' ' + sec.title + ' ';
    for (const b of sec.blocks) {
      if (b.type === 'paragraph') txt += stripHtml(b.html) + ' ';
      else if (b.type === 'list') {
        for (const it of b.items) {
          if (typeof it === 'string') txt += stripHtml(it) + ' ';
          else txt += stripHtml(it.html) + ' ' + it.sub.map(stripHtml).join(' ') + ' ';
        }
      } else if (b.type === 'table') {
        txt += (b.caption || '') + ' ' + b.headers.join(' ') + ' ';
        for (const r of b.rows) txt += r.map(stripHtml).join(' ') + ' ';
      }
    }
    return norm(txt);
  }

  const HAY_CACHE = new Map(SECTIONS.map(s => [s.id, sectionHay(s)]));

  function renderBlock(b) {
    if (b.type === 'paragraph') {
      return `<p class="tt-para">${b.html}</p>`;
    }
    if (b.type === 'list') {
      const items = b.items.map(it => {
        if (typeof it === 'string') return `<li>${it}</li>`;
        return `<li>${it.html}<ul class="tt-sublist">${it.sub.map(s => `<li>${s}</li>`).join('')}</ul></li>`;
      }).join('');
      return `<ul class="tt-list">${items}</ul>`;
    }
    if (b.type === 'table') {
      return `<div class="tt-table-wrap" role="region" aria-label="${esc(b.caption || 'Bảng tổng hợp')}">
        <table class="tt-table">
          <thead><tr>${b.headers.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>${b.rows.map(r => `<tr>${r.map((cell, ci) => ci === 0 ? `<th scope="row">${cell}</th>` : `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>`;
    }
    return '';
  }

  function renderSection(sec, prevGroup) {
    const groupHead = sec.groupTitle !== prevGroup
      ? `<h2 class="tt-group-title">${esc(sec.groupTitle)}</h2>`
      : '';
    return `${groupHead}<article class="tt-section" id="tt-${sec.id}">
      <div class="tt-sec-head">
        <h3>${esc(sec.title)}</h3>
        <a class="tt-practice-link" href="${sec.practiceHref}">${esc(sec.practiceLabel)} ${ico('right')}</a>
      </div>
      <div class="tt-sec-content">${sec.blocks.map(renderBlock).join('')}</div>
    </article>`;
  }

  function entryCard() {
    return `<a class="tt-entry" href="#trong-tam">
      <span class="tt-emblem">${ico('book')}</span>
      <span><strong>Cô đọng kiến thức trọng tâm 80/20</strong><small>Bài 1–9 · Bảng so sánh &amp; Ma trận bẫy trắc nghiệm · Có chế độ che từ khóa tự kiểm tra</small></span>
      <b>${SECTIONS.length} mục ${ico('right')}</b>
    </a>`;
  }

  function bindQuizReveal(container) {
    container.addEventListener('click', e => {
      if (!ui.quiz) return;
      const target = e.target.closest('strong');
      if (!target || target.closest('.tt-strategy')) return;
      target.classList.toggle('is-revealed');
    });
  }

  function showGuide(mainEl) {
    const q = norm(ui.search);
    const list = SECTIONS.filter(sec => {
      if (ui.tab !== 'all' && sec.cat !== ui.tab) return false;
      if (q && !HAY_CACHE.get(sec.id).includes(q)) return false;
      return true;
    });

    let prevGroup = '';
    const articlesHtml = list.map(sec => {
      const html = renderSection(sec, prevGroup);
      prevGroup = sec.groupTitle;
      return html;
    }).join('');

    const showStrategy = ui.tab === 'all' && !q;
    const tocHtml = list.map(s => `<a href="#tt-${s.id}" data-tt-jump="tt-${s.id}"><span>${esc(s.short)}</span>${esc(s.title.replace(/^(Bài \d+|Phần \d+)\.\s*/, ''))}</a>`).join('');

    mainEl.innerHTML = `
      <div class="tt-head">
        <a class="tt-back" href="#chu-de">${ico('left')} Tổng quan</a>
        <h1>Cô đọng kiến thức trọng tâm Lịch sử 12</h1>
        <p class="tt-lead">Chắt lọc 20% kiến thức cốt lõi nhất giúp giải quyết 80% câu hỏi trắc nghiệm cuối học kì I (Chủ đề 1, 2, 3 – từ Bài 1 đến Bài 9 và ma trận bẫy trắc nghiệm).</p>
      </div>

      <section class="tt-controls" aria-label="Lọc và tùy chọn đọc">
        <div class="tt-tabs" role="tablist" aria-label="Chọn phần kiến thức">
          ${TABS.map(t => `<button type="button" role="tab" aria-selected="${ui.tab === t.id}" class="tt-tab ${ui.tab === t.id ? 'is-active' : ''}" data-tt-tab="${t.id}">${esc(t.label)}</button>`).join('')}
        </div>
        <div class="tt-tools">
          <label class="tt-search">
            ${ico('search')}
            <input type="search" id="tt-search" value="${esc(ui.search)}" placeholder="Tìm mốc, sự kiện, khái niệm…" aria-label="Tìm kiến thức trọng tâm">
          </label>
          <button type="button" class="tt-btn ${ui.quiz ? 'is-active' : ''}" id="tt-quiz-toggle" aria-pressed="${ui.quiz}">
            ${ico(ui.quiz ? 'eyeOff' : 'eye')} <span>${ui.quiz ? 'Hiện từ khóa' : 'Che từ khóa đậm'}</span>
          </button>
          <button type="button" class="tt-btn tt-btn-ghost" id="tt-print">${ico('print')} <span>In bản ôn tập</span></button>
        </div>
      </section>

      ${ui.quiz ? `<p class="tt-quiz-hint" role="status">Đang bật chế độ tự kiểm tra. Bấm vào từng ô xám để lật xem từ khóa, hoặc bấm “Hiện từ khóa” để mở toàn bộ.</p>` : ''}

      <div class="tt-layout">
        <div class="tt-body ${ui.quiz ? 'is-quiz' : ''}" id="tt-body">
          ${showStrategy ? `<aside class="tt-strategy">${STRATEGY_HTML}</aside>` : ''}
          ${articlesHtml || `<div class="tt-empty"><p>Không tìm thấy nội dung khớp với “${esc(ui.search)}”.</p><button type="button" class="tt-btn" id="tt-clear">Xem toàn bộ 10 mục</button></div>`}
        </div>
        <aside class="tt-toc" aria-label="Mục lục nhanh">
          <div class="tt-toc-inner">
            <h2>Mục lục nhanh</h2>
            <nav>${tocHtml || '<p class="tt-toc-none">Không có mục khớp.</p>'}</nav>
          </div>
        </aside>
      </div>`;

    mainEl.querySelectorAll('[data-tt-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.tab = btn.dataset.ttTab;
        showGuide(mainEl);
      });
    });

    const searchInp = mainEl.querySelector('#tt-search');
    if (searchInp) {
      searchInp.addEventListener('input', () => {
        ui.search = searchInp.value;
        const pos = searchInp.selectionStart;
        showGuide(mainEl);
        const nextInp = mainEl.querySelector('#tt-search');
        if (nextInp) {
          nextInp.focus();
          try { nextInp.setSelectionRange(pos, pos); } catch (_) {}
        }
      });
    }

    mainEl.querySelector('#tt-quiz-toggle')?.addEventListener('click', () => {
      ui.quiz = !ui.quiz;
      showGuide(mainEl);
    });

    mainEl.querySelector('#tt-print')?.addEventListener('click', () => {
      if (typeof global.print === 'function') global.print();
    });

    mainEl.querySelector('#tt-clear')?.addEventListener('click', () => {
      ui.tab = 'all';
      ui.search = '';
      showGuide(mainEl);
    });

    mainEl.querySelectorAll('[data-tt-jump]').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const el = mainEl.querySelector('#' + link.dataset.ttJump);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    const bodyEl = mainEl.querySelector('#tt-body');
    if (bodyEl) bindQuizReveal(bodyEl);
  }

  const api = {
    SECTIONS,
    STRATEGY_HTML,
    entryCard,
    showGuide
  };

  global.SU_CORE_GUIDE = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
