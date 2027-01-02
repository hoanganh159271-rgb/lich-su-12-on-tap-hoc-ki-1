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

  // Lọc đúng theo tiêu đề mức độ trong tài liệu ôn tập của trường:
  // - Chủ đề 2, Lịch sử ASEAN, câu 143–149: mục “Mức độ vận dụng”.
  // - Chủ đề 3, Bài 6, câu 91–130: mục “Vận dụng”.
  function excludedReason(row,lesson) {
    if (lesson>6) return '';
    if (row.topic.id===2 && row.q.section==='Lịch sử ASEAN' && row.q.number>=143 && row.q.number<=149) {
      return 'Tài liệu xếp câu 143–149 Chủ đề 2 vào mục “Mức độ vận dụng”.';
    }
    if (row.topic.id===3 && lesson===6 && row.q.number>=91) {
      return 'Tài liệu xếp câu 91–130 Bài 6 vào mục “Vận dụng”.';
    }
    return '';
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
