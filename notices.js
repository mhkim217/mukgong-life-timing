// 묵공 주석: 공지는 게시일 순서대로 배열에 추가하며, 화면 번호는 1부터 차례로 부여합니다.
// 대문과 공지사항 목록은 같은 데이터를 사용합니다.
// 공지는 id, title, date, paragraphs를 사용하며, 표지는 cover로 지정합니다.
// paragraphs는 문장, 강조 문단({lead, text}), 소제목({heading}), 비교표({table}), 링크 목록({links})을 받습니다.
// 확인되지 않은 공지·게시일을 예시로 공개하지 않습니다.
(() => {
  const entries = [{
    id:'homepage-renewal-20261009',
    title:'홈페이지 개편 안내',
    date:'2026-10-09',
    paragraphs:[
      '묵공 Life Timing 홈페이지를 새롭게 정비했습니다.',
      '앱 소개와 서비스 안내를 보기 쉽게 구성하고, 연구소 소식을 전하는 공지사항과 고전연구 공간을 마련했습니다.',
      '고전연구에서는 『삼명통회』 「논삼형」 원문 이미지와 연구 검토 내용을 확인하실 수 있습니다. 각 메뉴의 내용과 연구 자료는 앞으로 차례로 보완해 나가겠습니다.',
      '방문해 주셔서 감사합니다.'
    ]
  }, {
    "id": "12ji-attributes-20261207",
    "title": "12지지 속성론",
    "date": "2026-12-07",
    "cover": {
      "src": "assets/publishing/12ji-attributes-cover-20261206.jpg",
      "alt": "『12지지 속성론』 표지 — 김명하",
      "width": 427,
      "height": 647
    },
    "paragraphs": [
      "옛사람은 봄의 첫머리에 인(寅)을 놓고, 그 끝자락에 진(辰)을 놓았다. 그 봄이 어찌 하루아침에 왔으랴. 흙이 풀리고, 싹이 트고, 잎이 벌어지는 데에는 저마다 때가 있다. 무슨 뜻으로 그렇게 놓았을까?",
      "묵공의 212쪽 연구 원고 『12지지 속성론』은 이 물음에서 출발한다. 태양의 움직임과 24절기를 따라가며, 열두 지지에 사계절의 변화가 어떻게 담겼는지 살펴보았다.",
      "이 책은 24절기를 바탕으로 한 해를 열두 월령(月令)으로 나눈다. 한 월령에는 두 절기가 들어간다. 인월(寅月)은 입춘이 드는 때에 시작하여 우수를 지나고, 진월(辰月)은 청명이 드는 때에 시작하여 곡우를 지난다. 같은 봄이라도 입춘 무렵의 땅과 곡우 무렵의 들을 보라. 그사이 얼마나 많은 것이 달라지는가.",
      "봄의 寅·卯·辰에는 기운이 일어나고, 여름의 巳·午·未에는 자란다. 가을의 申·酉·戌에는 결실을 거두고, 겨울의 亥·子·丑에는 거둔 것을 갈무리하며 새봄을 준비한다. 사계절에는 저마다 시작과 한창때가 있고, 다음 계절로 넘어가는 때가 있다. 진(辰)·미(未)·술(戌)·축(丑)은 바로 그 넘어가는 자리에 놓인 지지들이다.",
      "이 책을 처음 읽는 방법은 다음과 같다.",
      {
        "lead": "첫째, 그때를 보라.",
        "text": " 제Ⅲ장의 절기와 월령 대응표를 펼쳐 익숙한 지지 하나를 찾아보자. 어느 절기에 시작하며 그 계절의 어디에 놓이는가? 봄의 첫머리와 끝자락을 견주어 보면, 한 글자가 가리키는 때가 차차 분명해진다."
      },
      {
        "lead": "둘째, 앞달과 뒷달을 함께 보라.",
        "text": " 제Ⅳ장의 진월을 읽을 때는 인월과 묘월을 거슬러 보고, 뒤를 잇는 사월까지 살펴보자. 인월에 싹튼 것이 묘월에 밖으로 드러나고, 진월에는 움직임이 활발해진다. 이 책은 진월의 토(土)가 그렇게 펼쳐진 기운을 정돈하여 여름의 성장으로 이어 주는 작용을 살핀다."
      },
      {
        "lead": "셋째, 한 달의 뜻을 이해했거든 한 해를 돌아보라.",
        "text": " 지지 하나를 골라 월령과 방위, 그 무렵 자연이 변하는 모습을 읽고 나서 제Ⅴ장의 사계절 순환표를 펼쳐 보자. 봄에 일어난 것이 여름에 자라고, 가을에 거둔 것이 겨울에 간직된다. 겨울이 다하면 또 봄이다. 한 달씩 짚어 가다 보면 열두 지지가 한 해 안에서 어떻게 이어지는지 보일 것이다."
      },
      "책을 덮고 평소 다니던 길을 한번 걸어 보라. 어제와 같은 길인데 볕이 드는 자리가 조금 다르다. 늘 보던 나무의 가지 끝에도 변화가 보인다. 그때 책에서 읽은 한 글자를 떠올려 보라.",
      "묵공"
    ]
  }, {
    "id": "academic-aptitude-analysis-20261208",
    "title": "학업적성운분석 소개",
    "date": "2026-12-08",
    "paragraphs": [
      "“문제는 맞혔는데, 왜 그렇게 풀었는지 설명하기는 어려워요.”",
      "아이의 답안에서 이런 모습이 보일 때, 문제를 더 많이 풀게 하기 전에 살펴볼 일이 있습니다. 문제의 조건을 이해했는지, 풀이 방법을 스스로 골랐는지, 그 이유를 자기 말로 설명할 수 있는지 차례로 물어보는 일입니다. 묵공오행연구소의 학업적성운분석은 학생이 공부에서 어느 단계까지 해낼 수 있고, 다음에 무엇을 연습하면 좋을지 살피는 데 쓰입니다.",
      {
        "heading": "MBTI와는 무엇이 다른가요?"
      },
      "MBTI는 설문 응답을 바탕으로 성격의 선호를 살펴봅니다. 학생과 학부모가 “나는 어떤 방식이 편한가?”, “아이는 어떤 환경에서 자기 생각을 잘 표현하는가?”를 이야기하는 출발점이 될 수 있습니다.",
      {
        "links": [
          {
            "label": "마이어스브릭스 재단의 MBTI 안내",
            "href": "https://www.myersbriggs.org/unique-features-of-myers-briggs/is-the-mbti-a-test/"
          }
        ]
      },
      "묵공의 학업적성운분석은 “올해는 무엇을 연습하고, 그 변화는 어떻게 확인할까?”를 묻습니다. 출생정보와 전통 이론을 바탕으로 학습 성향과 잠재적성을 해석하고, 학생이 직접 해 볼 과제와 학부모가 함께 살펴볼 항목을 제시합니다. 전공도 점수표의 순위에서 한 걸음 더 나아가, 후보 분야에서 요구하는 활동을 해 보고 아이가 어떤 질문을 더 깊이 파고드는지 살펴봅니다.",
      {
        "table": {
          "label": "MBTI와 묵공 학업적성운분석 비교",
          "headers": [
            "비교 항목",
            "MBTI",
            "묵공 학업적성운분석"
          ],
          "rows": [
            [
              "무엇을 살피나요?",
              "자기보고 설문으로 성격의 선호를 살핍니다.",
              "출생정보와 전통 이론을 바탕으로 학습 성향과 잠재적성을 해석합니다."
            ],
            [
              "학생은 어떻게 활용하나요?",
              "자신이 어떤 방식과 환경을 선호하는지 돌아봅니다.",
              "올해의 연습 과제를 정하고, 자기 풀이에서 막힌 단계를 점검합니다."
            ],
            [
              "학부모는 무엇을 함께 보나요?",
              "아이가 편하게 느끼는 환경과 소통 방식을 이야기합니다.",
              "아이가 어떤 근거로 풀었는지, 조언을 듣고 무엇을 고쳤는지 살핍니다."
            ]
          ]
        }
      },
      {
        "heading": "정답을 맞힌 뒤, 풀이를 함께 봅니다"
      },
      "1년차 학부모 설명서에는 공책 6권에 9,000원인 묶음과 8권에 11,200원인 묶음을 비교하는 예가 나옵니다. 한 권당 가격은 각각 1,500원과 1,400원입니다. 아이가 정답을 골랐다면 이렇게 물어볼 수 있습니다. “두 묶음의 공책 수가 다른데, 왜 한 권 가격으로 바꾸어 비교했니?”",
      "아이가 계산은 했지만 그 이유를 설명하기 어렵다면, 다음 연습은 풀이의 첫 단계에 비교 기준을 한 줄로 적어 보는 것입니다. 보고서의 AI 학습 질문도 이때 쓸 수 있습니다. 아이가 자기 풀이를 보여 주고 “내가 빠뜨린 비교 기준을 질문으로 짚어 줘”라고 요청한 뒤, 답안을 직접 고쳐 보는 식입니다.",
      {
        "heading": "첫해의 기록을 다음 해에 이어 봅니다"
      },
      "1년차에는 과제를 어떻게 시작하고, 생각을 어떻게 표현하며, 받은 의견을 어떻게 반영하는지 살펴봅니다. 그때 남긴 풀이와 수정 기록은 다음 해의 변화를 확인하는 기준이 됩니다. 4년차 사례에서는 이해한 내용을 시험 답안과 보고서에 옮길 때, 요구 조건을 빠짐없이 충족하는지까지 살핍니다.",
      "보고서의 해석은 공부 방법과 전공을 탐색하는 참고자료입니다. 실제 진로와 진학은 학생의 흥미와 선택, 학교생활과 학업 기록, 지원 조건을 함께 살펴 판단합니다.",
      {
        "links": [
          {
            "label": "2026년 15세 1년차 보고서와 학부모 설명서",
            "href": "content.html#study/1"
          },
          {
            "label": "2029년 18세 4년차 보고서",
            "href": "content.html#study/2"
          }
        ]
      },
      "묵공오행연구소"
    ]
  }, {
    id:'monthly-calendar-2027',
    title:'2027년도 월별 달력',
    date:'2026-12-10',
    calendar:{
      year:2027,
      pdf:'assets/public-pdfs/2027-jeongmi-monthly-calendar.pdf',
      downloadName:'2027_묵공오행연구소_표준달력.pdf',
      title:'묵공오행연구소 2027년도 표준달력'
    },
    paragraphs:[
      '묵공오행연구소의 2027년도 정미년 월별 표준달력입니다. 아래에서 해당 월의 달력을 바로 확인하실 수 있으며, 전체 12개월 PDF를 내려받아 사용하실 수 있습니다.',
      '달력 미리보기는 한국 시간 기준으로 월이 바뀌면 자동으로 해당 월 달력으로 이동합니다. 2027년이 시작되기 전에는 1월 달력을 표시합니다.'
    ]
  }];
  // 새 공지는 기존 항목 뒤에 추가해 번호가 이어지도록 순서를 유지합니다.
  const ordered = [...entries];
  const formatDate = date => date.replaceAll('-', '.');
  const noticeUrl = entry => `content.html#notice/${encodeURIComponent(entry.id)}`;
  function renderList(container, limit = ordered.length) {
    container.replaceChildren();
    if (!ordered.length) {
      const empty = document.createElement('p');
      empty.className = 'notice-empty';
      empty.textContent = '등록된 공지사항이 없습니다.';
      const hint = document.createElement('span');
      hint.textContent = '연구소 소식과 이용 안내를 이곳에 전해 드립니다.';
      empty.append(hint);container.append(empty);return;
    }
    const list = document.createElement('ul');list.className = 'notice-list';
    ordered.slice(0, limit).forEach((entry, index) => {
      const row = document.createElement('li');
      const link = document.createElement('a');link.href = noticeUrl(entry);
      const number = document.createElement('span');number.className = 'notice-number';number.textContent = `${index + 1}.`;
      const title = document.createElement('span');title.className = 'notice-subject';
      const titleText = document.createElement('span');titleText.className = 'notice-subject-text';titleText.textContent = entry.title;
      const date = document.createElement('time');date.dateTime = entry.date;date.textContent = formatDate(entry.date);
      title.append(titleText,date);link.append(number,title);row.append(link);list.append(row);
    });container.append(list);
  }
  function renderTable({label,headers,rows}) {
    const wrapper = document.createElement('div');wrapper.className = 'research-table-wrap notice-table-wrap';
    const table = document.createElement('table');table.className = 'research-table notice-table';table.setAttribute('aria-label', label);
    const head = document.createElement('thead'), headRow = document.createElement('tr');
    headers.forEach(heading => {
      const cell = document.createElement('th');cell.scope = 'col';cell.textContent = heading;headRow.append(cell);
    });
    head.append(headRow);table.append(head);
    const body = document.createElement('tbody');
    rows.forEach(values => {
      const row = document.createElement('tr');
      values.forEach((value, index) => {
        const cell = document.createElement(index === 0 ? 'th' : 'td');
        if (index === 0) cell.scope = 'row';
        cell.textContent = value;row.append(cell);
      });
      body.append(row);
    });
    table.append(body);wrapper.append(table);return wrapper;
  }
  function renderLinks(links) {
    const list = document.createElement('ul');list.className = 'notice-article-links';
    links.forEach(({label,href}) => {
      const item = document.createElement('li'), link = document.createElement('a');
      link.href = href;link.textContent = label;item.append(link);list.append(item);
    });
    return list;
  }
  function renderDetail(container, entry) {
    const date = document.createElement('p');date.className = 'notice-date';
    const time = document.createElement('time');time.dateTime = entry.date;time.textContent = `게시일: ${formatDate(entry.date)}`;
    date.append(time);container.append(date);
    if (entry.cover) {
      const cover = document.createElement('img');
      cover.className = 'notice-cover';
      cover.src = entry.cover.src;
      cover.alt = entry.cover.alt;
      cover.width = entry.cover.width;
      cover.height = entry.cover.height;
      cover.decoding = 'async';
      container.append(cover);
    }
    entry.paragraphs.forEach(paragraph => {
      if (typeof paragraph === 'string') {
        const p = document.createElement('p');p.textContent = paragraph;container.append(p);
      } else if (paragraph.heading) {
        const h = document.createElement('h2');h.className = 'notice-article-heading';h.textContent = paragraph.heading;container.append(h);
      } else if (paragraph.table) {
        container.append(renderTable(paragraph.table));
      } else if (paragraph.links) {
        container.append(renderLinks(paragraph.links));
      } else {
        const p = document.createElement('p'), lead = document.createElement('strong');
        lead.textContent = paragraph.lead;p.append(lead, paragraph.text);container.append(p);
      }
    });
    if (entry.calendar) {
      const calendar = entry.calendar;
      const section = document.createElement('section');
      section.className = 'notice-calendar';
      const now = new Date();
      const currentYear = Number(new Intl.DateTimeFormat('en-US', {timeZone:'Asia/Seoul', year:'numeric'}).format(now));
      const currentMonth = Number(new Intl.DateTimeFormat('en-US', {timeZone:'Asia/Seoul', month:'numeric'}).format(now));
      let page = currentYear < calendar.year ? 1 : currentYear > calendar.year ? 12 : currentMonth;
      const monthLabel = `${calendar.year}년 ${page}월 달력`;
      const heading = document.createElement('h2');
      heading.className = 'notice-calendar-title';
      heading.textContent = monthLabel;
      section.append(heading);
      const frame = document.createElement('iframe');
      frame.className = 'notice-calendar-frame';
      frame.title = monthLabel + ' 미리보기';
      frame.loading = 'eager';
      frame.src = `${calendar.pdf}#page=${page}&zoom=page-width&toolbar=0&navpanes=0`;
      section.append(frame);
      window.setInterval(() => {
        const parts = new Intl.DateTimeFormat('en-US', {timeZone:'Asia/Seoul', year:'numeric', month:'numeric'}).formatToParts(new Date());
        const values = Object.fromEntries(parts.filter(part => part.type === 'year' || part.type === 'month').map(part => [part.type, Number(part.value)]));
        const nextPage = values.year < calendar.year ? 1 : values.year > calendar.year ? 12 : values.month;
        if (nextPage === page) return;
        page = nextPage;
        const nextLabel = `${calendar.year}년 ${page}월 달력`;
        heading.textContent = nextLabel;
        frame.title = nextLabel + ' 미리보기';
        frame.src = `${calendar.pdf}#page=${page}&zoom=page-width&toolbar=0&navpanes=0`;
      }, 60000);
      const actions = document.createElement('nav');
      actions.className = 'notice-calendar-actions';
      actions.setAttribute('aria-label', '2027년도 달력 파일');
      const open = document.createElement('a');
      open.href = calendar.pdf;
      open.target = '_blank';
      open.rel = 'noopener noreferrer';
      open.textContent = '전체 달력 PDF 보기';
      const download = document.createElement('a');
      download.href = calendar.pdf;
      download.download = calendar.downloadName;
      download.textContent = '2027년도 달력 다운로드';
      actions.append(open, download);
      section.append(actions);
      container.append(section);
    }
    const back = document.createElement('a');back.className = 'notice-back';back.href = 'content.html#board';back.textContent = '← 공지사항 전체 보기';container.append(back);
  }
  window.MukgongNotices = Object.freeze({entries:ordered,renderList,renderDetail});
  const home = document.getElementById('homeNotices');
  if (home) renderList(home, 4);
})();
