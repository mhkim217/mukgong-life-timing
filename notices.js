// 묵공 주석: 공지는 게시일 순서대로 배열에 추가하며, 화면 번호는 1부터 차례로 부여합니다.
// 대문과 공지사항 목록은 같은 데이터를 사용합니다.
// 공지는 id, title, date, paragraphs를 사용하며, 표지는 cover로 지정합니다.
// paragraphs는 문자열 또는 첫 문장을 강조하는 {lead, text}를 받습니다.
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
      const p = document.createElement('p');
      if (typeof paragraph === 'string') {
        p.textContent = paragraph;
      } else {
        const lead = document.createElement('strong');
        lead.textContent = paragraph.lead;
        p.append(lead, paragraph.text);
      }
      container.append(p);
    });
    const back = document.createElement('a');back.className = 'notice-back';back.href = 'content.html#board';back.textContent = '← 공지사항 전체 보기';container.append(back);
  }
  window.MukgongNotices = Object.freeze({entries:ordered,renderList,renderDetail});
  const home = document.getElementById('homeNotices');
  if (home) renderList(home, 4);
})();
