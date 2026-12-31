'use strict';

// Dữ liệu biên tập cho đề cương HKI. Các danh sách dưới đây dùng SỐ IN TRÊN ĐỀ.
// Câu trùng số và câu chùm được tách trước khi tra cứu. Tiến độ vẫn dùng row.key.
function createExamGuide(bank) {
  const titles=[
    '', 'Liên hợp quốc', 'Trật tự thế giới trong Chiến tranh lạnh',
    'Trật tự thế giới sau Chiến tranh lạnh', 'Sự ra đời và phát triển của ASEAN',
    'Cộng đồng ASEAN', 'Cách mạng tháng Tám năm 1945',
    'Kháng chiến chống Pháp', 'Kháng chiến chống Mỹ', 'Bảo vệ Tổ quốc sau tháng 4-1975'
  ];
  const un = new Set([1,4,5,6,16,32,38,40,47,49,51,57,59,63,64,66,67,68,69,72,78,80,83,87,88,97,98,101,103,106,112,114,115,119,122,125,127,129,134,137,139,145,148,149,151,153,160,164,171,173,181,184,188,200,201,202,203,204,205,206,207]);
  const coldWar = new Set([2,8,10,14,15,18,19,21,24,28,29,30,33,37,41,44,46,48,53,56,60,61,65,70,81,85,86,89,92,93,95,99,104,107,108,111,116,117,120,126,128,132,133,140,141,144,146,147,154,156,159,161,162,165,168,170,175,178,180,183,186,193,195,197,199]);
  const community=new Set([94,121,131,198,199,200,201,202,203,204]);
  function lessonOf(row) {
    const {q,topic}=row, n=q.number;
    if (q.lesson) return q.lesson;
    if (topic.id===1) {
      if (row.repeated || un.has(n)) return 1;
      return coldWar.has(n) ? 2 : 3;
    }
    return (n>=150 && n<=192) || community.has(n) ? 5 : 4;
  }

  // Chỉ 143–149 phần Lịch sử ASEAN nằm dưới tiêu đề “Mức độ vận dụng”.
  // Các dòng khác là phân loại tham khảo theo thao tác cần làm, không dò từ khóa.
  const exclusions=[null,
    [
      [[175,195],'Liên hệ trật tự hai cực với hoàn cảnh và con đường hội nhập của Việt Nam.'],
      [[183,185],'Khái quát quan hệ giữa các cường quốc và sự biến đổi của trật tự thế giới.'],
      [[187],'Liên hệ xu thế thế giới với cơ hội phát triển của Việt Nam.'],
      [[188,202],'Áp dụng nguyên tắc của Liên hợp quốc vào vấn đề Biển Đông.'],
      [[189,194],'Đánh giá tác động và quá trình hình thành trật tự thế giới mới.'],
      [[203],'Đặt nguyên tắc của Liên hợp quốc vào bối cảnh đối đầu giữa hai phe.'],
      [[207],'Đối chiếu các giai đoạn lịch sử để đánh giá nhận xét về sự thành lập Liên hợp quốc.']
    ],
    [
      [[143,144,145,146,147,148,149],'Đề cương xếp câu 143–149 vào mục “Mức độ vận dụng”.'],
      [[176],'Đánh giá triển vọng phát triển của Cộng đồng ASEAN.'],
      [[177,178],'Liên hệ cơ hội và thách thức của Cộng đồng ASEAN với Việt Nam.'],
      [[179],'Lựa chọn giải pháp để các nước thành viên đạt mục tiêu chung.'],
      [[193,199],'So sánh các tổ chức hoặc văn kiện quốc tế.'],
      [[194,195,196,197],'Đánh giá quá trình phát triển, đóng góp của ASEAN hoặc vai trò của Việt Nam.'],
      [[201,202],'Liên hệ các yếu tố hội nhập và thực tiễn đối ngoại.']
    ],
    [
      [[15,20,103,104,112],'Vận dụng bài học lịch sử vào xây dựng và bảo vệ Tổ quốc hiện nay.'],
      [[68,109],'Liên hệ, đối chiếu cách đấu tranh giữa các thời kì lịch sử.'],
      [[92,93,97,98,99,102,105,107,113,114,122,125,126],'Tổng hợp nhiều sự kiện để đánh giá tính chất, đặc điểm hoặc nghệ thuật giành chính quyền.'],
      [[94,115,116,117,118,119],'So sánh Cách mạng tháng Tám với cuộc cách mạng hoặc cuộc kháng chiến khác.'],
      [[95,127],'Dùng dẫn chứng lịch sử để phản biện một nhận định.'],
      [[110,124,128,129],'Suy luận từ thực tiễn để nhận xét tư tưởng, lực lượng hoặc vai trò lãnh đạo.'],
      [[120,121,130],'Rút ra bài học về tổ chức lực lượng, chỉ đạo khởi nghĩa hoặc liên hệ khu vực.']
    ]
  ];
  function excludedReason(row,lesson) {
    if (lesson>6) return '';
    if (row.q.section==='Câu hỏi chùm') {
      return row.q.number===2 ? 'Tổng hợp tư liệu để nhận xét sự thay đổi trong hoạt động của ASEAN.' : '';
    }
    const group=exclusions[row.topic.id].find(([numbers])=>numbers.includes(row.q.number));
    return group ? group[1] : '';
  }

  // Nhận biết gồm yêu cầu nhớ trực tiếp mốc, chủ thể, văn kiện, mục tiêu...
  // Các câu còn lại trong phạm vi Bài 1–6 yêu cầu thông hiểu.
  const recall=[
    null,
    new Set([1,3,4,5,6,7,8,10,11,13,14,15,16,17,18,19,20,21,22,23,24,25,27,28,29,30,32,33,34,36,37,38,39,40,41,42,43,44,46,47,48,49,50,51,53,54,55,56,57,58,62,63,64,65,66,67,68,69,70,72,78,79,80,82,83,86,87,88,89,93,96,97,106,112,113,114,116,117,119,120,122,127,134,135,137,138,143,148,149,151,161,171,176,178,179,181,206]),
    new Set([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19,20,21,22,23,24,25,26,27,28,29,31,33,34,36,37,38,39,40,42,44,45,47,48,50,51,53,54,55,57,58,59,60,62,63,64,65,66,67,68,70,74,76,78,79,80,81,82,83,84,86,88,90,91,94,99,101,113,115,122,128,133,142,150,151,152,154,155,156,157,158,159,160,162,168,169,172,173,174,180,181,183,184,189,190,191,192]),
    new Set([1,2,5,6,7,8,11,13,19,27,28,29,30,32,34,35,38,39,40,46,47,49,52,54,56,57,61,62,67,69,70,72,73,75,76,78,79,80,82,84,87])
  ];
  const levels={nb:'Nhận biết',th:'Thông hiểu',vd:'Vận dụng trở lên',all:'Đủ mức độ'};
  const info=new Map();
  const included=[], excluded=[];
  for (const row of bank.all.rows) {
    const lesson=lessonOf(row), reason=excludedReason(row,lesson);
    const recallOnly=row.q.section==='Câu hỏi chùm' ? row.q.number===1 : recall[row.topic.id].has(row.q.number);
    const level=lesson>6 ? 'all' : reason ? 'vd' : recallOnly ? 'nb':'th';
    info.set(row.key,{lesson,level,reason});
    (reason?excluded:included).push(row);
  }
  const byLesson=(a,b)=>info.get(a.key).lesson-info.get(b.key).lesson;
  included.sort(byLesson);
  excluded.sort(byLesson);

  // Dùng chung tập câu cho danh sách, điều hướng, lượt trộn và đặt lại.
  const scopes=[];
  function register(code,title,rows) {
    const scope={id:'thi-'+code,code,title,rows,exam:true};
    bank.scopes.set(scope.id,scope);
    scopes.push(scope);
    return scope;
  }
  const all=register('tat-ca','Tất cả 9 bài',included);
  const basic=register('1-6','Bài 1–6',included.filter(row=>info.get(row.key).lesson<=6));
  register('7-9','Bài 7–9',included.filter(row=>info.get(row.key).lesson>=7));
  for (let n=1;n<=9;n++) {
    register(String(n),'Bài '+n+' · '+titles[n],included.filter(row=>info.get(row.key).lesson===n));
  }
  for (const level of ['nb','th']) {
    register(level,levels[level]+' · Bài 1–6',basic.rows.filter(row=>info.get(row.key).level===level));
  }
  return {info,titles,levels,scopes,all,excluded};
}
if (typeof module!=='undefined') module.exports=createExamGuide;
