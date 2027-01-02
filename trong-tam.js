'use strict';

/* Mô-đun Cô đọng kiến thức trọng tâm Lịch sử 12 (Nguyên lý Pareto 80/20 · Ôn tập cuối học kì I)
   Độc lập 100% offline / file://, tiền tố CSS tt-* để không xung đột style.css / practice.css / de-thi.css. */
(function (global) {
  const STRATEGY_HTML = `<strong>Chiến lược ôn tập Pareto 80/20</strong>
    <p>Qua phân tích toàn bộ ngân hàng câu hỏi ôn tập cuối kì I, đề thi tập trung dày đặc vào <strong>4 trục kiến thức</strong>: (1) Phân biệt Mục tiêu – Nguyên tắc – Vai trò của các tổ chức quốc tế (LHQ, ASEAN); (2) Mốc chuyển biến của Trật tự hai cực I-an-ta sang xu thế Đa cực; (3) Diễn biến, tính chất và nghệ thuật quân sự của Cách mạng tháng Tám và hai cuộc kháng chiến (1945–1975); (4) Chủ quyền biên giới, biển đảo sau 1975 và bài học lịch sử xuyên suốt.</p>`;

  const TABS = [
    { id: 'all', label: 'Tất cả' },
    { id: 'focus', label: 'Ôn kĩ' },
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
      focus: true,
      blocks: [
        {
          type: 'list',
          items: [
            {
              html: '<strong>Bối cảnh lịch sử &amp; Quá trình hình thành:</strong>',
              sub: [
                '<em>Bối cảnh:</em> Sau năm 1945, nhiều nước Đông Nam Á giành độc lập, gặp khó khăn về kinh tế nên có <strong>nhu cầu hợp tác để cùng phát triển</strong>; muốn <strong>hạn chế ảnh hưởng của các cường quốc bên ngoài</strong>; chịu tác động sâu sắc của Chiến tranh lạnh và sự sa lầy của Mỹ ở Việt Nam; đồng thời chịu cổ vũ từ xu thế liên kết khu vực (sự thành công của Cộng đồng Kinh tế châu Âu – EEC).',
                '<em>Tiền thân:</em> Hiệp hội Đông Nam Á – <strong>ASA (1961</strong>: Ma-lai-xi-a, Thái Lan, Phi-líp-pin) và <strong>MAPHILINDO (1963</strong>: Ma-lai-xi-a, Phi-líp-pin, In-đô-nê-xi-a) đều không thành công do tranh chấp lãnh thổ. Năm <strong>1966</strong>, Thái Lan gửi dự thảo thành lập tổ chức mới.',
                '<em>Thành lập:</em> Ngày <strong>8/8/1967</strong>, tại Băng Cốc (Thái Lan), 5 nước sáng lập (<strong>In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po, Thái Lan</strong>) kí <em>Tuyên bố Băng Cốc</em> thành lập ASEAN.'
              ]
            },
            {
              html: '<strong>Mục đích thành lập (Tuyên bố Băng Cốc 1967):</strong>',
              sub: [
                'Thúc đẩy tăng trưởng kinh tế, tiến bộ xã hội và phát triển văn hóa thông qua hợp tác chung, hướng tới một Đông Nam Á hòa bình và thịnh vượng.',
                'Duy trì hòa bình, ổn định khu vực thông qua tôn trọng công lí, nguyên tắc luật pháp và tuân thủ Hiến chương Liên hợp quốc.',
                'Thúc đẩy cộng tác, giúp đỡ lẫn nhau về kinh tế, xã hội, văn hóa, khoa học–kĩ thuật, hành chính; hỗ trợ đào tạo, khai thác thế mạnh kinh tế, mở rộng thương mại, cải thiện giao thông liên lạc, thúc đẩy nghiên cứu Đông Nam Á và hợp tác cùng có lợi với các tổ chức quốc tế tương đồng.'
              ]
            },
            {
              html: '<strong>Hành trình mở rộng thành viên (ASEAN 5 → ASEAN 10):</strong>',
              sub: [
                '<strong>1984:</strong> Bru-nây (thứ 6 – <em>quốc gia duy nhất gia nhập trong thời kì Chiến tranh lạnh</em>).',
                '<strong>1995: Việt Nam (thứ 7)</strong> – đánh dấu bước phát triển của quá trình hòa giải, hòa nhập Đông Nam Á; chứng tỏ khác biệt về ý thức hệ có thể hòa giải; mở ra triển vọng liên kết toàn khu vực và đẩy nhanh sự phát triển của ASEAN.',
                '<strong>1997:</strong> Lào và Mi-an-ma (thứ 8, 9). <strong>1999: Cam-pu-chia (thứ 10)</strong> – hoàn thành ý tưởng ASEAN toàn khu vực.',
                '<em>Nguyên nhân mở rộng lâu dài, đầy trở ngại:</em> Tác động của Chiến tranh lạnh và cục diện hai cực; thời gian giành độc lập của các nước không đồng đều; sự đối đầu giữa ASEAN và 3 nước Đông Dương do <strong>vấn đề Cam-pu-chia (1979–1991)</strong>; khác biệt về thể chế chính trị.',
                '<em>Thời cơ &amp; Thách thức của Việt Nam khi gia nhập ASEAN (1995):</em> Thời cơ giao lưu kinh tế, văn hóa, giáo dục, KH-KT, y tế, thể thao và tham gia giải quyết các vấn đề khu vực; thách thức cạnh tranh kinh tế quyết liệt.'
              ]
            }
          ]
        },
        {
          type: 'table',
          caption: 'Các giai đoạn phát triển của ASEAN (1967 – nay)',
          headers: ['Giai đoạn', 'Đặc điểm chính & Sự kiện bước ngoặt'],
          rows: [
            [
              '<strong>1967 – 1976</strong>',
              'Thành lập, xây dựng nền móng, chú trọng hợp tác chính trị – an ninh (do Chiến tranh lạnh tác động mạnh), nhưng hợp tác còn lỏng lẻo, chưa có vị thế cao. Cơ chế cao nhất: <strong>Hội nghị Bộ trưởng Ngoại giao</strong>. Tuyên bố ZOPFAN (1971 – khu vực hòa bình, tự do, trung lập). <strong>Bước ngoặt khởi sắc: Hiệp ước Ba-li (2/1976)</strong> (xác định nguyên tắc cơ bản trong quan hệ giữa các nước).'
            ],
            [
              '<strong>1976 – 1999</strong>',
              'Thiết lập quan hệ chính trị ổn định, mở rộng thành viên (5 → 10 nước), tham gia giải quyết vấn đề Cam-pu-chia, nâng cao uy tín quốc tế. Cơ chế cao nhất chuyển sang <strong>Hội nghị Thượng đỉnh</strong>. Kí thỏa thuận AFTA (1992), lập Diễn đàn khu vực ARF (1994).'
            ],
            [
              '<strong>1999 – 2015</strong>',
              'Hoàn thiện cơ cấu tổ chức, tăng cường hợp tác nội khối và quốc tế, từng bước chuẩn bị cho sự ra đời của Cộng đồng ASEAN. Ra <strong>Tuyên bố Ba-li II (2003)</strong>, thông qua <strong>Hiến chương ASEAN (2007)</strong> – cơ sở pháp lý xây dựng Cộng đồng.'
            ],
            [
              '<strong>2015 – nay</strong>',
              'Cộng đồng ASEAN chính thức thành lập (2015) với 3 trụ cột; đẩy mạnh hợp tác đối thoại với bên ngoài; thông qua Tầm nhìn 2025 (2015/2016) và <strong>Tuyên bố Hà Nội (Hội nghị cấp cao 37, 11/2020)</strong> về Tầm nhìn sau 2025.'
            ]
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
      focus: true,
      blocks: [
        {
          type: 'list',
          items: [
            {
              html: '<strong>Bối cảnh lịch sử &amp; Thời cơ "ngàn năm có một":</strong>',
              sub: [
                '<em>Khách quan (Thế giới):</em> Chiến tranh thế giới thứ hai đi đến kết thúc; Mỹ ném 2 quả bom nguyên tử xuống Nhật, Hồng quân Liên Xô tấn công đạo quân Quan Đông → ngày <strong>15/8/1945</strong>, Nhật hoàng tuyên bố đầu hàng Đồng minh không điều kiện.',
                '<em>Chủ quan (Trong nước):</em> Quân Nhật ở Đông Dương rệu rã như rắn mất đầu, Chính phủ bù nhìn Trần Trọng Kim hoang mang. Đảng Cộng sản Đông Dương đã có <strong>15 năm chuẩn bị chu đáo</strong> về đường lối, lực lượng, căn cứ địa (Khu giải phóng Việt Bắc) và tập dượt quần chúng qua cao trào kháng Nhật cứu nước (3/1945).',
                '<em>Thời cơ đan xen nguy cơ:</em> Thời cơ tồn tại rất ngắn, từ khi <strong>Nhật đầu hàng Đồng minh (15/8)</strong> đến <strong>trước khi quân Đồng minh vào Đông Dương</strong> giải giáp Nhật. Nguy cơ mới: Quân Đồng minh sắp kéo vào, Pháp mưu toan trở lại, tay sai ngóc đầu dậy → Đảng chủ trương hành động gấp rút theo 3 nguyên tắc: <strong>Tập trung – Thống nhất – Kịp thời</strong>.'
              ]
            },
            {
              html: '<strong>Diễn biến cốt lõi (Tháng 8 – đầu tháng 9/1945):</strong>',
              sub: [
                '<strong>13/8/1945:</strong> Trung ương Đảng và Tổng bộ Việt Minh lập Ủy ban Khởi nghĩa toàn quốc, ban bố <strong>Quân lệnh số 1</strong>, chính thức phát lệnh Tổng khởi nghĩa trên cả nước.',
                '<strong>14–15/8/1945:</strong> Hội nghị toàn quốc của Đảng (Tân Trào) thông qua kế hoạch lãnh đạo toàn dân Tổng khởi nghĩa; nhiều xã, huyện ở đồng bằng sông Hồng, Thanh Hóa, Nghệ An, Hà Tĩnh vận dụng Chỉ thị <em>"Nhật – Pháp bắn nhau và hành động của chúng ta"</em> chủ động khởi nghĩa thắng lợi.',
                '<strong>16–17/8/1945: Đại hội Quốc dân (Tân Trào)</strong> tán thành chủ trương Tổng khởi nghĩa, thông qua 10 chính sách Việt Minh, cử <strong>Ủy ban Dân tộc Giải phóng Việt Nam</strong> do Hồ Chí Minh làm Chủ tịch (tiền thân Chính phủ lâm thời). Chiều 16/8, Võ Nguyên Giáp chỉ huy Giải phóng quân tiến về giải phóng thị xã <strong>Thái Nguyên</strong>.',
                '<strong>18/8/1945:</strong> 4 tỉnh giành chính quyền ở tỉnh lị sớm nhất: <strong>Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam</strong>.',
                '<strong>19/8 (Hà Nội), 23/8 (Huế), 25/8 (Sài Gòn):</strong> Đánh chiếm cơ quan đầu não kẻ thù (tại Hà Nội: chiều 17/8 biến mít tinh của Tổng hội Viên chức thành biểu tình tuần hành; sáng 19/8 mít tinh tại Nhà hát Lớn rồi biểu tình vũ trang chiếm Phủ Khâm sai Bắc Bộ, Sở Mật thám, Sở Cảnh sát, Trại Bảo an binh) → tác động quyết định đến cả nước.',
                '<strong>28/8/1945:</strong> 2 tỉnh cuối cùng (Đồng Nai Thượng, Hà Tiên). <strong>30/8/1945:</strong> Vua Bảo Đại thoái vị (chế độ quân chủ chuyên chế sụp đổ, thể hiện tư tưởng nhân văn). <strong>2/9/1945:</strong> Chủ tịch Hồ Chí Minh đọc <em>Tuyên ngôn Độc lập</em> tại Quảng trường Ba Đình, khai sinh nước Việt Nam Dân chủ Cộng hòa (nhà nước công nông đầu tiên ở Đông Nam Á).'
              ]
            },
            {
              html: '<strong>Tính chất, Đặc điểm &amp; Nghệ thuật chỉ đạo (Hay ra câu hỏi vận dụng/đúng-sai):</strong>',
              sub: [
                '<em>Tính chất:</em> Cuộc <strong>cách mạng giải phóng dân tộc điển hình</strong> (hoàn thành nhiệm vụ độc lập dân tộc, lập nhà nước của toàn dân); mang <strong>tính dân chủ</strong> (lật đổ phong kiến, đưa nhân dân làm chủ, là bộ phận của lực lượng hòa bình chống phát xít; <em>lưu ý: chưa xóa bỏ hoàn toàn tàn dư phong kiến và chưa thực hiện triệt để "người cày có ruộng"</em>); mang <strong>tính nhân dân sâu sắc</strong> và <strong>tính bạo lực rõ nét</strong> (không phải phương pháp hòa bình, dù diễn ra nhanh chóng, ít đổ máu).',
                '<em>Lực lượng &amp; Hình thái:</em> Kết hợp <strong>lực lượng chính trị</strong> (đông đảo nhất, giữ vai trò <strong>quyết định</strong> thắng lợi) với <strong>lực lượng vũ trang</strong> (xung kích, hỗ trợ, còn sơ khai). Đi từ khởi nghĩa từng phần lên Tổng khởi nghĩa; kết hợp nông thôn và thành thị (giành chính quyền ở các đô thị lớn có vai trò quyết định).',
                '<em>So sánh với Cách mạng tháng Mười Nga (1917):</em> Đều đưa nhân dân lao động lên làm chủ đất nước và chịu tác động của chiến tranh thế giới.'
              ]
            },
            {
              html: '<strong>Nguyên nhân thắng lợi, Ý nghĩa &amp; 4 Bài học kinh nghiệm:</strong>',
              sub: [
                '<em>Nguyên nhân chủ quan:</em> (1) Sự lãnh đạo sáng suốt của Đảng Cộng sản Đông Dương đứng đầu là Hồ Chí Minh (quyết định); (2) Truyền thống yêu nước, đoàn kết toàn dân trong Mặt trận Việt Minh; (3) Sự chủ động, linh hoạt của các cấp bộ Đảng; (4) Quá trình chuẩn bị lâu dài, chu đáo suốt 15 năm (<em>bác bỏ hoàn toàn luận điệu xuyên tạc "ăn may, lấp lỗ trống quyền lực"</em>). <em>Khách quan:</em> Chiến thắng của Liên Xô và quân Đồng minh chống phát xít (<em>lưu ý: chưa có sự viện trợ của Liên Xô, Trung Quốc hay các nước XHCN</em>).',
                '<em>Ý nghĩa:</em> Lật đổ Pháp–Nhật và chế độ quân chủ; mở ra kỉ nguyên độc lập, tự do, nhân dân làm chủ; Đảng từ bí mật trở thành đảng cầm quyền; góp phần đánh bại phát xít, chọc thủng khâu yếu nhất hệ thống thuộc địa, cổ vũ phong trào giải phóng dân tộc thế giới.',
                '<em>4 bài học kinh nghiệm:</em> (1) Sự lãnh đạo đúng đắn, sáng tạo của Đảng; (2) Xây dựng và phát huy sức mạnh khối đại đoàn kết dân tộc trong Mặt trận thống nhất; (3) Xác định, chủ động tạo và chớp thời cơ; (4) Kết hợp sức mạnh dân tộc với sức mạnh thời đại (<em>sức mạnh thời đại ở đây là chiến thắng phát xít của quân Đồng minh</em>).'
              ]
            }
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
      focus: true,
      blocks: [
        {
          type: 'list',
          items: [
            {
              html: '<strong>Bối cảnh &amp; Đặc điểm lớn nhất:</strong>',
              sub: [
                '<em>Thế giới:</em> Chiến tranh lạnh và đối đầu Đông–Tây diễn ra căng thẳng; quan hệ giữa các nước lớn diễn biến phức tạp; hệ thống XHCN (Liên Xô, Trung Quốc, Đông Âu) lớn mạnh; phong trào giải phóng dân tộc và hòa bình dân chủ phát triển.',
                '<em>Trong nước:</em> Sau Hiệp định Giơ-ne-vơ (1954), đất nước tạm thời bị chia cắt làm 2 miền với 2 chế độ chính trị khác nhau (Mỹ dựng chính quyền Ngô Đình Diệm, phá hoại tổng tuyển cử, biến miền Nam thành thuộc địa kiểu mới và căn cứ quân sự).',
                '<em>Đường lối chiến lược (Đại hội III, 9/1960):</em> Một Đảng lãnh đạo đồng thời <strong>2 nhiệm vụ chiến lược</strong> ở 2 miền có quan hệ mật thiết: Cách mạng XHCN ở miền Bắc (vai trò <strong>quyết định nhất</strong> đối với sự phát triển của cách mạng cả nước – hậu phương lớn) và Cách mạng dân tộc dân chủ nhân dân ở miền Nam (vai trò <strong>quyết định trực tiếp</strong> đối với sự nghiệp giải phóng miền Nam).'
              ]
            }
          ]
        },
        {
          type: 'table',
          caption: 'Diễn biến ở hai miền và mặt trận ngoại giao (1954–1975)',
          headers: ['Giai đoạn', 'Miền Bắc (Hậu phương lớn)', 'Miền Nam (Tiền tuyến lớn & Mặt trận Ngoại giao)'],
          rows: [
            [
              '<strong>1954 – 1960</strong>',
              '<strong>1954–1957:</strong> Hoàn thành cải cách ruộng đất (6 đợt giảm tô, 4 đợt CCRĐ → xóa bỏ giai cấp địa chủ, thực hiện "người cày có ruộng"), khôi phục kinh tế, hàn gắn vết thương chiến tranh. <strong>1958–1960:</strong> Cải tạo quan hệ sản xuất (khâu chính: <strong>hợp tác hóa nông nghiệp</strong>), trọng tâm phát triển kinh tế quốc doanh.',
              '<strong>1954–1958:</strong> Đấu tranh chính trị hòa bình đòi Mỹ–Diệm thi hành Hiệp định Giơ-ne-vơ, giữ gìn lực lượng (từ 1957 kết hợp đấu tranh vũ trang). <strong>Nghị quyết 15 (1/1959):</strong> Quyết định dùng <strong>bạo lực cách mạng</strong> đánh đổ Mỹ–Diệm (chính trị chủ yếu kết hợp vũ trang). <strong>Phong trào Đồng khởi (1959–1960):</strong> Nổ ra lẻ tẻ ở Vĩnh Thạnh (Bình Định), Bác Ái (Ninh Thuận), Trà Bồng (Quảng Ngãi) rồi lan rộng, tiêu biểu ở <strong>Bến Tre</strong>; lập Ủy ban nhân dân tự quản → phá sản "Chiến tranh đơn phương", chuyển cách mạng miền Nam từ thế giữ gìn lực lượng sang <strong>thế tiến công</strong>; ra đời <strong>Mặt trận Dân tộc giải phóng miền Nam Việt Nam (20/12/1960)</strong>.'
            ],
            [
              '<strong>1961 – 1965</strong>',
              'Thực hiện <strong>Kế hoạch Nhà nước 5 năm lần thứ nhất</strong> (bước đầu xây dựng cơ sở vật chất kĩ thuật CNXH: phát triển công–nông nghiệp, củng cố kinh tế quốc doanh) và tăng cường chi viện miền Nam qua đường Hồ Chí Minh (giai đoạn 1964–1965 bộ đội bổ sung tăng hơn 2 lần).',
              'Hoàn thiện tổ chức: lập Trung ương Cục miền Nam (1/1961), <strong>Quân Giải phóng miền Nam (2/1961)</strong>. Đánh địch trên <strong>3 vùng chiến lược</strong> (rừng núi, nông thôn đồng bằng, đô thị) bằng <strong>3 mũi giáp công</strong> (chính trị, quân sự, binh vận). Đấu tranh chính trị đô thị (Sài Gòn, Huế, Đà Nẵng: tín đồ Phật giáo, "đội quân tóc dài" góp phần lật đổ Ngô Đình Diệm); phá "ấp chiến lược". Quân sự: <strong>Ấp Bắc (2/1/1963)</strong> mở khả năng đánh bại; <strong>Bình Giã (12/1964)</strong> phá sản cơ bản; <strong>An Lão, Ba Gia, Đồng Xoài (1965)</strong> phá sản hoàn toàn "Chiến tranh đặc biệt".'
            ],
            [
              '<strong>1965 – 1968</strong>',
              'Chống <strong>chiến tranh phá hoại lần 1</strong> của Mỹ (cớ: Sự kiện Vịnh Bắc Bộ 5/8/1964; từ 1965 đánh phá bằng không quân, hải quân nhằm phá tiềm lực, chặn chi viện, uy hiếp tinh thần). Bắn rơi 3.243 máy bay, bắn chìm 143 tàu chiến. Chi viện tăng gấp 10 lần (<em>"Thóc không thiếu một cân, quân không thiếu một người"</em>).',
              'Chống "Chiến tranh cục bộ" (quân dân cả hai miền trực tiếp đánh Mỹ). Quân sự: thắng mở đầu ở <strong>Núi Thành (5/1965)</strong>, <strong>Vạn Tường (8/1965</strong> – "Ấp Bắc" với quân Mỹ, mở cao trào <em>"Tìm Mỹ mà đánh, lùng ngụy mà diệt"</em>); đánh bại 2 mùa khô (1965–1966: Đông Nam Bộ &amp; Liên khu V; 1966–1967). Chính trị: đòi Mỹ rút quân, đòi tự do dân chủ. Ngoại giao: <strong>1967</strong> nâng thành một mặt trận. <strong>Tổng tiến công Xuân Mậu Thân 1968</strong> (mở màn đêm giao thừa) mở bước ngoặt, buộc Mỹ tuyên bố <strong>"phi Mỹ hóa"</strong>, chấm dứt không điều kiện phá hoại miền Bắc, chấp nhận đàm phán ở Pa-ri.'
            ],
            [
              '<strong>1969 – 1973</strong>',
              'Chống <strong>chiến tranh phá hoại lần 2</strong> (16/4/1972). Đập tan cuộc tập kích B-52 trong 12 ngày đêm làm nên trận <strong>"Điện Biên Phủ trên không" (18–29/12/1972)</strong> → buộc Mỹ ngừng hẳn phá hoại (15/1/1973) và kí <strong>Hiệp định Pa-ri (27/1/1973)</strong>. Năm 1972 động viên hơn 22 vạn thanh niên chi viện.',
              'Chính trị: <strong>6/6/1969</strong> lập Chính phủ Cách mạng lâm thời Cộng hòa miền Nam VN; <strong>4/1970</strong> Hội nghị cấp cao 3 nước Đông Dương. Quân sự: đánh bại địch ở Cam-pu-chia (1970), <strong>Lam Sơn 719 – Đường 9 Nam Lào (1971)</strong>, Cánh đồng Chum – Xiêng Khoảng (1972); <strong>Tiến công chiến lược 1972</strong> (hướng chủ yếu Quảng Trị, Tây Nguyên, Đông Nam Bộ) buộc Mỹ <strong>"Mỹ hóa" trở lại</strong>. Ngoại giao: Đàm phán 4 bên (25/1/1969) → <strong>Hiệp định Pa-ri (27/1/1973)</strong> buộc Mỹ rút quân ("Đánh cho Mỹ cút"), làm thay đổi so sánh lực lượng có lợi cho ta.'
            ],
            [
              '<strong>1973 – 1975</strong>',
              'Đến 1974 cơ bản khôi phục kinh tế (nhiều ngành vượt mức 1964 và 1971). Dốc sức chi viện gần 20 vạn bộ đội (1973–1974) và 57.000 bộ đội (đầu 1975) cho chiến trường miền Nam, Lào, Cam-pu-chia.',
              'Mỹ giữ lại 2 vạn cố vấn, chính quyền Sài Gòn phá Hiệp định Pa-ri ("tràn ngập lãnh thổ", "bình định – lấn chiếm"). <strong>Nghị quyết 21 (7/1973):</strong> Xác định kẻ thù là Mỹ và tập đoàn Nguyễn Văn Thiệu, tiếp tục con đường <strong>bạo lực cách mạng</strong>. Thắng lợi <strong>Đường 14 – Phước Long (6/1/1975)</strong> (trận trinh sát chiến lược). Bộ Chính trị đề ra kế hoạch giải phóng miền Nam trong 2 năm 1975–1976 (linh hoạt: nếu thời cơ đến lập tức giải phóng trong 1975). <strong>Tổng tiến công Xuân 1975</strong> qua 3 chiến dịch: (1) <strong>Tây Nguyên (4–24/3)</strong> (chọn Tây Nguyên vì vị trí chiến lược, địch sơ hở, cơ sở quần chúng vững; trận then chốt Buôn Ma Thuột → chuyển sang tổng tiến công chiến lược); (2) <strong>Huế – Đà Nẵng (21–29/3)</strong> (26/3 giải phóng Huế, 29/3 giải phóng Đà Nẵng); (3) <strong>Hồ Chí Minh (26–30/4)</strong> (đập tan Phan Rang, Xuân Lộc; phương châm <em>"Thần tốc, táo bạo, bất ngờ, chắc thắng"</em>; 5 cánh quân tiến vào Sài Gòn; 10h45 vào Dinh Độc Lập, 11h30 ngày 30/4 cắm cờ, Dương Văn Minh đầu hàng vô điều kiện). <strong>2/5/1975:</strong> Giải phóng Châu Đốc (tỉnh cuối cùng).'
            ]
          ]
        },
        {
          type: 'table',
          caption: 'So sánh 3 chiến lược của Mỹ',
          headers: ['So sánh 3 chiến lược của Mỹ', 'Chiến tranh đặc biệt (1961–1965)', 'Chiến tranh cục bộ (1965–1968)', 'Việt Nam hóa chiến tranh (1969–1973)'],
          rows: [
            ['<strong>Điểm giống</strong>', 'Đều là <strong>loại hình chiến tranh xâm lược thực dân mới</strong> của Mỹ, nhằm chia cắt lâu dài Việt Nam và biến miền Nam thành thuộc địa kiểu mới.'],
            [
              '<strong>Lực lượng chủ yếu</strong>',
              'Quân đội Sài Gòn + hệ thống cố vấn Mỹ (MACV).',
              '<strong>Quân viễn chinh Mỹ là chủ yếu</strong> + quân đồng minh + quân Sài Gòn.',
              'Quân đội Sài Gòn + phối hợp <strong>hỏa lực, không quân, hải quân, hậu cần Mỹ</strong>.'
            ],
            [
              '<strong>Âm mưu &amp; Thủ đoạn</strong>',
              '"Dùng người Việt đánh người Việt"; lập <strong>"ấp chiến lược"</strong> (xương sống); trực thăng vận, thiết xa vận; kế hoạch Xta-lây Tay-lo.',
              'Dựa ưu thế quân sự mở hành quân <strong>"tìm diệt" và "bình định"</strong>; đồng thời mở rộng chiến tranh phá hoại miền Bắc lần 1.',
              '"Dùng người Việt đánh người Việt", "Đông Dương hóa"; Mỹ <strong>thỏa hiệp TQ, hòa hoãn LX (1972)</strong>; phá hoại miền Bắc lần 2.'
            ],
            [
              '<strong>Đòn đánh bại của ta</strong>',
              'Ấp Bắc (63) → Bình Giã (64) → An Lão, Ba Gia, Đồng Xoài (65).',
              'Vạn Tường (65) → 2 mùa khô → <strong>Xuân Mậu Thân 1968</strong> ("phi Mỹ hóa").',
              'Đường 9 Nam Lào (71) → <strong>Tiến công 1972</strong> ("Mỹ hóa" lại) + ĐBP trên không (72).'
            ]
          ]
        },
        {
          type: 'paragraph',
          html: '<strong>Nguyên nhân &amp; Ý nghĩa (1954–1975):</strong> <em>Chủ quan:</em> Sự lãnh đạo đúng đắn, độc lập, tự chủ của Đảng và Hồ Chí Minh (nhân tố hàng đầu); truyền thống yêu nước, chiến đấu dũng cảm của nhân dân 2 miền; hậu phương miền Bắc lớn mạnh. <em>Khách quan:</em> Đoàn kết 3 nước Đông Dương; giúp đỡ của Liên Xô, Trung Quốc, phe XHCN; phong trào phản chiến của nhân dân Mỹ và thế giới. <em>Ý nghĩa:</em> Kết thúc 21 năm chống Mỹ, 30 năm chiến tranh giải phóng dân tộc (1945–1975); hoàn thành cách mạng dân tộc dân chủ nhân dân, thống nhất đất nước; <strong>mở ra kỉ nguyên đất nước độc lập, thống nhất, đi lên CNXH</strong>; là sự kiện có tầm quan trọng quốc tế to lớn và tính thời đại sâu sắc.'
        }
      ],
      recap: [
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
      focus: true,
      blocks: [
        {
          type: 'list',
          items: [
            {
              html: '<strong>Bối cảnh lịch sử sau tháng 4/1975:</strong>',
              sub: [
                '<em>Thuận lợi:</em> Đất nước hoàn toàn độc lập, thống nhất về mặt nhà nước, đi lên CNXH (<strong>độc lập và thống nhất</strong> là điều kiện cơ bản để phát huy sức mạnh toàn diện bảo vệ Tổ quốc); xu thế hòa hoãn Đông–Tây tiếp diễn.',
                '<em>Khó khăn:</em> Hậu quả chiến tranh rất nặng nề; bị Mỹ bao vây, cấm vận; quan hệ Việt Nam – Trung Quốc và Việt Nam – Cam-pu-chia có nhiều bất ổn; thế giới còn nhiều xung đột.'
              ]
            },
            {
              html: '<strong>Diễn biến 3 mặt trận bảo vệ Tổ quốc (Tính chất chung: Tự vệ, chính nghĩa):</strong>',
              sub: [
                '<strong>Biên giới Tây Nam (1975–1979):</strong> Từ tháng 5/1975 đến 1978, tập đoàn diệt chủng Pôn Pốt – Iêng Xa-ri – Khiêu Xăm-phon (Khơ-me Đỏ) đánh chiếm đảo Phú Quốc, Thổ Chu, xâm phạm biên giới từ Hà Tiên đến Tây Ninh và sát hại dân thường. Ngày <strong>22/12/1978</strong>, Pôn Pốt huy động 19 sư đoàn tấn công Tây Ninh. Thực hiện quyền tự vệ chính đáng, quân dân ta phản công quét sạch quân xâm lược; đồng thời theo yêu cầu của Mặt trận Đoàn kết dân tộc cứu nước Cam-pu-chia, quân tình nguyện Việt Nam giúp bạn lật đổ chế độ diệt chủng, giải phóng Thủ đô Phnôm Pênh ngày <strong>7/1/1979</strong>.',
                '<strong>Biên giới phía Bắc (1979–1989):</strong> Ngày <strong>17/2/1979</strong>, Trung Quốc điều 32 sư đoàn tấn công dọc biên giới 6 tỉnh từ <strong>Móng Cái (Quảng Ninh) đến Phong Thổ (Lai Châu)</strong> (chiến đấu quyết liệt ở Cao Bằng, Lạng Sơn, Lào Cai...) với thủ đoạn "đánh nhanh thắng nhanh". Quân dân ta kiên cường đánh trả kết hợp sự phản đối mạnh mẽ của dư luận thế giới buộc Trung Quốc rút quân (<strong>5–18/3/1979</strong>). Tình hình căng thẳng kéo dài đến cuối 1989, đặc biệt ác liệt giai đoạn <strong>1984–1989 tại Vị Xuyên (Hà Giang)</strong>.'
              ]
            },
            {
              html: '<strong>Chủ quyền quốc gia ở Biển Đông (1975–nay):</strong>',
              sub: [
                '<em>Hành động pháp lý &amp; quản lý hành chính:</em> Ra <strong>Tuyên bố 12/5/1977</strong> về lãnh hải, vùng tiếp giáp, vùng đặc quyền kinh tế và thềm lục địa; năm <strong>1982</strong> thành lập huyện đảo <strong>Hoàng Sa</strong> (Đà Nẵng) và <strong>Trường Sa</strong> (Khánh Hòa); năm <strong>1994</strong> là nước thứ 63 phê chuẩn <strong>UNCLOS 1982</strong>; năm <strong>2002</strong> ASEAN và Trung Quốc kí <strong>DOC</strong> (Tuyên bố về ứng xử của các bên ở Biển Đông); năm <strong>2007</strong> lập thị trấn Trường Sa, xã Song Tử Tây, Sinh Tồn; ban hành Luật Biển Việt Nam, Luật Cảnh sát biển Việt Nam; xây dựng bia chủ quyền, phát triển kinh tế–xã hội trên đảo.',
                '<em>Đấu tranh thực địa &amp; ngoại giao:</em> Năm <strong>1988</strong>, Hải quân nhân dân Việt Nam anh dũng chiến đấu bảo vệ chủ quyền tại <strong>Gạc Ma, Cô Lin, Len Đao</strong> (64 chiến sĩ hi sinh tại Gạc Ma); năm <strong>2012</strong> kiên quyết phản đối Trung Quốc lập trái phép TP Tam Sa; tháng <strong>5–7/2014</strong>, khi Trung Quốc hạ đặt trái phép giàn khoan <strong>Hải Dương-981</strong> trong vùng đặc quyền kinh tế Việt Nam, ta tăng cường lực lượng thực địa kết hợp đấu tranh ngoại giao buộc Trung Quốc rút giàn khoan (16/7/2014).',
                '<em>Chủ trương nhất quán:</em> Kiên quyết, kiên trì giải quyết tranh chấp bằng <strong>biện pháp hòa bình, tuân thủ luật pháp quốc tế</strong> (<em>không</em> chủ động tấn công vũ trang hay liên minh quân sự).'
              ]
            },
            '<strong>Ý nghĩa lịch sử (sau 4/1975):</strong> <em>Trong nước:</em> Làm thất bại âm mưu xâm lược, chống phá của các thế lực thù địch; bảo vệ vững chắc độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ; tạo điều kiện thuận lợi xây dựng đất nước (vai trò quan trọng đối với sự sinh tồn và phát triển của dân tộc). <em>Quốc tế:</em> Làm tròn nghĩa vụ quốc tế với nhân dân Cam-pu-chia; góp phần bảo vệ hòa bình, ổn định ở Đông Dương và Đông Nam Á.',
            {
              html: '<strong>4 Bài học lịch sử xuyên suốt của các cuộc kháng chiến bảo vệ Tổ quốc (1945 – nay):</strong>',
              sub: [
                '<strong>1. Phát huy tinh thần yêu nước:</strong> Nguồn sức mạnh tổng hợp (sẵn sàng chiến đấu, hi sinh); hiện nay cần đẩy mạnh giáo dục thế hệ trẻ để tạo động lực xây dựng và bảo vệ đất nước.',
                '<strong>2. Củng cố, tăng cường khối đại đoàn kết dân tộc:</strong> Nguồn sức mạnh, <strong>nhân tố quyết định thắng lợi</strong>, thể hiện qua hệ thống Mặt trận (Việt Minh, Liên Việt, MTDTGPMNVN, hiện nay là <strong>Mặt trận Tổ quốc Việt Nam</strong>).',
                '<strong>3. Kết hợp sức mạnh dân tộc với sức mạnh thời đại:</strong> Nhân tố quan trọng (trong đó <em>sức mạnh dân tộc là yếu tố quyết định</em>); phát huy nội lực kết hợp tranh thủ xu thế mới và ủng hộ quốc tế; kết hợp chặt chẽ hai nhiệm vụ xây dựng và bảo vệ Tổ quốc.',
                '<strong>4. Phát triển, sáng tạo nghệ thuật lãnh đạo và nghệ thuật quân sự:</strong> <em>Nghệ thuật lãnh đạo:</em> Đường lối đúng đắn từng thời kì (vừa kháng chiến vừa kiến quốc; đồng thời 2 nhiệm vụ chiến lược; kết hợp quân sự – chính trị – ngoại giao). <em>Nghệ thuật quân sự:</em> Chiến tranh nhân dân; kết hợp chiến tranh du kích với chính quy; đánh địch bằng 3 mũi giáp công; phối hợp mặt trận chính diện và sau lưng địch; kết hợp 3 thứ quân; tư tưởng chiến lược chủ đạo là <strong>chủ động tiến công địch</strong>.'
              ]
            }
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
    return String(html || '').replace(/<\/?(strong|em)>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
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
      download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
      eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
      eyeOff: '<path d="M17.9 17.9A10.7 10.7 0 0 1 12 19c-6.4 0-10-7-10-7a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A9.1 9.1 0 0 1 12 4c6.4 0 10 7 10 7a18.5 18.5 0 0 1-2.2 3.2M1 1l22 22"/>',
      print: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>'
    };
    return `<svg class="tt-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p[name] || ''}</svg>`;
  }

  function blockText(blocks) {
    let txt = '';
    for (const b of blocks) {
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

  const HAY_CACHE = new Map(SECTIONS.map(s => [
    s.id, norm(s.groupTitle + ' ' + s.title + (s.focus ? ' Trọng tâm ôn kĩ' : '') + ' ' + blockText(s.blocks))
  ]));
  const RECAP_CACHE = new Map(SECTIONS.filter(s => s.recap).map(s => [s.id, blockText(s.recap)]));

  function renderRow(row, headers) {
    // Dòng "Điểm giống" dùng chung một ô cho cả ba chiến lược.
    const shared = row.length === 2 && headers.length > 2;
    const cells = row.slice(1).map((cell, i) => {
      const attr = shared ? `colspan="${headers.length - 1}"` : `data-label="${esc(headers[i + 1])}"`;
      return `<td ${attr}>${cell}</td>`;
    });
    return `<tr><th scope="row">${row[0]}</th>${cells.join('')}</tr>`;
  }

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
          <tbody>${b.rows.map(row => renderRow(row, b.headers)).join('')}</tbody>
        </table>
      </div>`;
    }
    return '';
  }

  function renderSection(sec, prevGroup, q) {
    const groupHead = sec.groupTitle !== prevGroup
      ? `<h2 class="tt-group-title">${esc(sec.groupTitle)}</h2>`
      : '';
    const recap = sec.recap ? `<details class="tt-recap"${q && RECAP_CACHE.get(sec.id).includes(q) ? ' open' : ''}>
      <summary>Ôn nhanh ${esc(sec.short)} theo 5 giai đoạn</summary>
      ${sec.recap.map(renderBlock).join('')}
    </details>` : '';
    return `${groupHead}<article class="tt-section" id="tt-${sec.id}">
      <div class="tt-sec-head">
        <h3>${esc(sec.title)}${sec.focus ? ' <span class="tt-focus">Trọng tâm ôn kĩ</span>' : ''}</h3>
        <a class="tt-practice-link" href="${sec.practiceHref}">${esc(sec.practiceLabel)} ${ico('right')}</a>
      </div>
      <div class="tt-sec-content">${sec.blocks.map(renderBlock).join('')}${recap}</div>
    </article>`;
  }

  function entryCard() {
    return `<a class="tt-entry" href="#trong-tam">
      <span class="tt-emblem">${ico('book')}</span>
      <span><strong>Cô đọng kiến thức trọng tâm 80/20</strong><small>Bài 1–9 · Ôn kĩ Bài 4, 6, 8, 9 · Bảng so sánh và bẫy trắc nghiệm · PDF 15 trang</small></span>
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
      if (ui.tab === 'focus' ? !sec.focus : ui.tab !== 'all' && sec.cat !== ui.tab) return false;
      if (q && !HAY_CACHE.get(sec.id).includes(q) && !RECAP_CACHE.get(sec.id)?.includes(q)) return false;
      return true;
    });

    let prevGroup = '';
    const articlesHtml = list.map(sec => {
      const html = renderSection(sec, prevGroup, q);
      prevGroup = sec.groupTitle;
      return html;
    }).join('');

    const showStrategy = ui.tab === 'all' && !q;
    const tocHtml = list.map(s => `<a href="#tt-${s.id}" data-tt-jump="tt-${s.id}"><span>${esc(s.short)}</span>${esc(s.title.replace(/^(Bài \d+|Phần \d+)\.\s*/, ''))}</a>`).join('');

    mainEl.innerHTML = `
      <div class="tt-head">
        <a class="tt-back" href="#chu-de">${ico('left')} Tổng quan</a>
        <h1>Cô đọng kiến thức trọng tâm Lịch sử 12</h1>
        <p class="tt-lead">Ôn cuối học kì I theo nguyên lý Pareto 80/20. Chọn <strong>Ôn kĩ</strong> để tập trung vào Bài 4, 6, 8 và 9 hoặc xem <strong>Bẫy trắc nghiệm</strong> để phân biệt 7 cặp khái niệm dễ nhầm.</p>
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
          <a class="tt-btn tt-btn-ghost" href="./lich-su-12-pareto-80-20.pdf" download>${ico('download')} <span>Tải PDF · 15 trang</span></a>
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
