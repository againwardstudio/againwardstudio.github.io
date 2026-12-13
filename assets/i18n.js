(function () {
  var STORAGE_KEY = 'aw_lang';

  var DICT = {
    ko: {
      'skip': '본문으로',
      'brand.aria': '이어하기 스튜디오 홈',
      'brand.sub': '이어하기 스튜디오',
      'nav.aria': '주요 메뉴',
      'nav.games': '게임',
      'nav.studio': '스튜디오',
      'nav.contact': '문의',
      'lang.aria': '언어 선택',
      'back.games': '← 게임 목록',

      /* Home */
      'home.title': '이어하기 스튜디오 | AgainWard Studio',
      'home.desc': '서울의 독립 게임 개발사 이어하기 스튜디오. Google Play에 출시한 통통연금술과 출시를 준비 중인 그날의 조각들 시리즈를 만나 보세요.',
      'home.eyebrow': '서울 독립 게임 개발사',
      'home.headline': '잠깐 멈췄다 다시 이어 하고 싶은 게임을 만듭니다.',
      'home.chip.store': 'Google Play',
      'home.chip.langs': '5개 언어 지원',
      'home.chip.nologin': '계정 없이 바로 시작',

      'home.tt.badge': 'Google Play 출시',
      'home.tt.genre': '아케이드 · 벽돌깨기 로그라이트',
      'home.tt.title': '통통연금술',
      'home.tt.hook': '작은 공방의 커다란 모험',
      'home.tt.desc': '구슬을 튕겨 적을 부수고, 15가지 연성을 조합해 강해지는 한 손 아케이드 게임.',
      'home.tt.ctaPlay': 'Google Play에서 받기',
      'home.tt.ctaMore': '게임 소개 보기',
      'home.tt.alt': '통통연금술의 꼬마 연금술사',
      'home.tt.gameplayAlt': '연금술사가 쏜 구슬이 적을 향해 튕기는 실제 플레이 화면',

      'home.album.badge': '출시 준비 중',
      'home.album.genre': '이야기 퍼즐',
      'home.album.series': '그날의 조각들',
      'home.album.title': '엄마의 사진첩',
      'home.album.desc': '빛바랜 사진 한 장에 남은 엄마의 어린 시절. 비어 있는 마지막 한 칸의 이야기를 맞춰 보세요.',
      'home.album.more': '게임 소개 보기',
      'home.album.alt': '빛바랜 사진 속 세 아이',

      'home.grandma.badge': '출시 준비 중',
      'home.grandma.genre': '이야기 퍼즐',
      'home.grandma.series': '그날의 조각들',
      'home.grandma.title': '할머니의 이야기',
      'home.grandma.desc': '할머니가 어렸을 때, 이 마을은 어떤 모습이었을까요?',
      'home.grandma.alt': '할머니와 아이가 함께 펼쳐 보는 지도',

      'home.office.badge': '개발 중',
      'home.office.genre': '회계 시뮬레이션',
      'home.office.title': '대차는 맞추고 퇴근합니다',
      'home.office.desc': '오늘도 회계팀의 하루가 시작됩니다.',
      'home.office.alt': '햇살이 비치는 사무실의 빈 책상들',

      'home.studio.kicker': 'THE STUDIO',
      'home.studio.title': '이어하기 스튜디오',
      'home.studio.bio': '서울에서 모바일·온라인 게임을 만드는 독립 개발사입니다. 한 손으로 즐기는 아케이드부터 가족의 기억을 따라가는 퍼즐까지, 다양한 방식으로 플레이어를 만납니다.',
      'home.contact.biz': '사업 · 협업',
      'home.contact.sup': '플레이어 지원',

      'home.val1.title': '계정 없이 바로 시작',
      'home.val1.desc': '복잡한 회원가입이나 강제 로그인 없이 기기에서 곧바로 플레이할 수 있습니다.',
      'home.val2.title': '플레이어를 존중하는 설계',
      'home.val2.desc': '강제 전면 광고는 넣지 않습니다. 보상형 광고는 누를 때만 보여 드리고, 이야기 퍼즐에는 광고가 없습니다.',
      'home.val3.title': '5개 언어 지원',
      'home.val3.desc': '한국어, English, 日本語, 简体中文, 繁體中文으로 즐길 수 있습니다.',

      'legal.aria': '개인정보처리방침',
      'legal.studio': '스튜디오 개인정보처리방침',
      'legal.tt': '통통연금술',
      'legal.grandma': '할머니의 이야기',
      'legal.album': '엄마의 사진첩',

      /* Business info */
      'biz.title': '사업자 정보',
      'biz.name.l': '상호',
      'biz.rep.l': '대표자',
      'biz.reg.l': '사업자등록번호',
      'biz.reg.link': '사업자정보 확인',
      'biz.mail.l': '통신판매업 신고번호',
      'biz.mail.v': '제 2026-서울구로-2027 호 (신고기관: 서울특별시 구로구)',
      'biz.email.l': '전자우편',
      'biz.host.l': '호스팅서비스 제공자',
      'biz.addr.l': '주소',
      'biz.addr.v': '서울특별시 구로구 구로중앙로 207, B1층 B36-가6호(구로동, 오퍼스1)',

      /* TongTong Detail */
      'tt.title': '통통연금술 | 이어하기 스튜디오',
      'tt.desc': '구슬을 튕겨 적을 부수고, 연성을 골라 강해지는 벽돌깨기 로그라이트 통통연금술. Google Play에서 만나 보세요.',
      'tt.badge': 'Google Play 출시',
      'tt.status': '아케이드 · 전체이용가',
      'tt.name': '통통연금술',
      'tt.hook': '작은 공방의 커다란 모험',
      'tt.pitch': '구슬을 튕겨 적을 부수고, 연성을 골라 강해지는 벽돌깨기 로그라이트',
      'tt.cta': 'Google Play에서 받기',
      'tt.about.title': '게임 소개',
      'tt.about.lead': '꼬마 연금술사의 작은 공방에 몬스터가 몰려옵니다. 구슬을 쏘아 벽에 튕기고, 한 줄씩 내려오는 적을 선에 닿기 전에 부수세요. 한국어, English, 日本語, 简体中文, 繁體中文을 지원합니다.',
      'tt.feat1.title': '한 손으로 끝나는 조작',
      'tt.feat1.desc': '화면을 끌어 방향을 잡고 손을 떼면 구슬이 줄지어 날아갑니다. 벽에 한 번 튕긴 뒤의 길까지 조준선이 보여 줍니다.',
      'tt.feat2.title': '판마다 달라지는 조합',
      'tt.feat2.desc': '화염, 관통, 분신, 폭발, 연쇄, 독, 빙결 등 15가지 연성 가운데 세 가지를 골라 레벨을 올립니다.',
      'tt.feat3.title': '다섯 지역과 무한 모드',
      'tt.feat3.desc': '지역마다 고유한 적과 규칙, 패턴이 다른 보스 20종이 기다립니다. 지역을 돌파하면 무한 모드가 열립니다.',
      'tt.info.title': '알아 두세요',
      'tt.info1.title': '계정 없이 바로 시작',
      'tt.info1.desc': '회원가입이나 로그인이 없습니다. 게임 진행 기록은 기기 안에 저장되며 개발자에게 전송되지 않습니다.',
      'tt.info2.title': '광고는 누를 때만',
      'tt.info2.desc': '보상형 광고는 이용자가 버튼을 눌렀을 때만 보여 드립니다.',
      'tt.info3.title': '문의와 개인정보',
      'tt.info3.html': '문의는 <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>으로 보내 주세요. 자세한 내용은 <a href="privacy/">통통연금술 개인정보처리방침</a>에서 볼 수 있습니다.',
      'tt.faq.title': '자주 묻는 질문',
      'tt.faq1.q': '회원가입이나 로그인이 필요한가요?',
      'tt.faq1.a': '아니요. 회원가입과 로그인 없이 이용합니다.',
      'tt.faq2.q': '게임 진행 기록은 어디에 저장되나요?',
      'tt.faq2.a': '진행, 재화, 설정, 구매 여부는 기기 안의 게임 저장 파일에 기록됩니다. 개발자에게 전송되지 않기 때문에 개발자가 저장 기록을 확인하거나 대신 복구해 드릴 수 없습니다.',
      'tt.faq3.q': '앱을 다시 설치하거나 휴대폰을 바꾸면 진행 기록이 남나요?',
      'tt.faq3.a': '앱을 삭제하거나 앱 데이터를 지우면 기기의 저장 파일도 함께 삭제됩니다. 기기의 Android 백업(Google 계정 백업)이 켜져 있으면 앱을 다시 설치하거나 새 기기로 옮길 때 진행을 되살릴 수 있습니다. 삭제하거나 옮기기 전에 백업 설정을 확인해 주세요.',
      'tt.faq4.q': '광고는 언제 나오나요?',
      'tt.faq4.a': '이용자가 버튼을 눌렀을 때만 보는 보상형 광고(Google AdMob)입니다.',
      'tt.faq5.q': '광고를 봤는데 보상을 받지 못했어요.',
      'tt.faq5.html': '인터넷 연결을 확인해 주세요. 문제가 계속되면 발생한 날짜와 시간, 기기 모델, Android 버전, 게임 버전을 <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>으로 보내 주세요.',
      'tt.faq6.q': '황금 인장을 구매했는데 적용되지 않아요.',
      'tt.faq6.html': '구매에 사용한 Google 계정으로 Google Play에 로그인했는지 확인하고, 인터넷에 연결한 상태에서 게임을 다시 실행해 주세요. 그래도 적용되지 않으면 Google Play 주문번호(GPA.로 시작)를 <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>으로 보내 주세요. 카드 번호 같은 결제 정보는 보내지 마세요.',
      'tt.faq7.q': '오류를 발견했어요. 어떻게 알려 드리면 되나요?',
      'tt.faq7.html': '기기 모델, Android 버전, 게임 버전, 오류가 생기기까지의 과정을 화면 캡처와 함께 <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>으로 보내 주세요.',
      'tt.faq8.q': '개인정보는 어떻게 처리되나요?',
      'tt.faq8.html': '<a href="privacy/">통통연금술 개인정보처리방침</a>에서 자세히 볼 수 있습니다.',
      'tt.foot.privacy': '통통연금술 개인정보처리방침',

      /* Mom's Album Detail */
      'ma.title': '그날의 조각들: 엄마의 사진첩 | 이어하기 스튜디오',
      'ma.desc': '엄마의 오래된 사진첩에 비어 있는 마지막 한 칸. 사진 속 장면을 살펴보고 맞추며 그날의 이야기를 따라가는 이야기 퍼즐 그날의 조각들: 엄마의 사진첩.',
      'ma.badge': '그날의 조각들 시리즈',
      'ma.status': '이야기 퍼즐 · 7~12세',
      'ma.name': '엄마의 사진첩',
      'ma.hook': '빛바랜 사진 한 장에 남은 엄마의 어린 시절',
      'ma.pitch': '1990년대 엄마의 어린 시절을 따라 사진첩을 펼치며 100가지 퍼즐과 추억을 찾아요',
      'ma.soon': 'Google Play 출시 준비 중',
      'ma.about.title': '게임 소개',
      'ma.about.lead': '한 칸이 비어 있는 엄마의 오래된 사진첩을 함께 펼쳐 보세요. 1990년대 어느 여름날, 어린 시절의 엄마 ‘서연’과 친구들 ‘도윤’, ‘나래’가 사진기와 수첩을 들고 남긴 하루의 기록을 따라갑니다. 한국어, English, 日本語, 简体中文, 繁體中文을 지원합니다.',
      'ma.feat1.title': '열 장의 이야기, 백 개의 놀이',
      'ma.feat1.desc': '이야기를 이어 가는 놀이 80개와 언제든 따로 즐기는 선택 놀이 20개가 열 장에 걸쳐 펼쳐집니다.',
      'ma.feat2.title': '보고, 놓고, 이어 보기',
      'ma.feat2.desc': '틀린 그림 찾기, 사진 조각 맞추기, 물 따르기, 밀기 퍼즐, 대칭·접기, 자와 컴퍼스로 자리 찾기 등 여러 가지 놀이가 있습니다.',
      'ma.feat3.title': '막히면 단계별 도움',
      'ma.feat3.desc': '도움은 세 단계로 나뉘어 있고, 이미 놓은 조각을 지우거나 대신 풀어 주지 않습니다. 아이가 스스로 끝까지 풀 수 있어요.',
      'ma.info.title': '알아 두세요',
      'ma.info1.title': '1장은 무료, 광고 없음',
      'ma.info1.desc': '1장의 열 문제와 1장 끝 장면은 무료입니다. 그 뒤는 한 번 구매하면 2~10장이 모두 열리며, 광고는 없습니다.',
      'ma.info2.title': '계정 없이 바로 시작',
      'ma.info2.desc': '회원가입이나 로그인이 없습니다. 게임 진행 기록은 기기 안에 저장되며 개발자에게 전송되지 않습니다.',
      'ma.info3.title': '문의와 개인정보',
      'ma.info3.html': '문의는 <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>으로 보내 주세요. 자세한 내용은 <a href="privacy/">엄마의 사진첩 개인정보처리방침</a>에서 볼 수 있습니다.',
      'ma.faq.title': '자주 묻는 질문',
      'ma.faq1.q': '회원가입이나 로그인이 필요한가요?',
      'ma.faq1.a': '아니요. 회원가입과 로그인 없이 이용합니다.',
      'ma.faq2.q': '무료로 어디까지 할 수 있나요?',
      'ma.faq2.a': '1장의 열 문제와 1장 끝 장면까지 무료입니다. 2~10장 전체 이야기는 한 번 구매하면 열립니다. 가격은 Google Play에서 확인할 수 있습니다.',
      'ma.faq3.q': '광고가 나오나요?',
      'ma.faq3.a': '아니요. 이 게임에는 광고가 없습니다.',
      'ma.faq4.q': '게임 진행 기록은 어디에 저장되나요?',
      'ma.faq4.a': '진행과 설정, 구매 여부는 기기 안의 게임 저장 파일에 기록됩니다. 개발자에게 전송되지 않기 때문에 개발자가 저장 기록을 확인하거나 대신 복구해 드릴 수 없습니다.',
      'ma.faqO.q': '인터넷이 없어도 할 수 있나요?',
      'ma.faqO.a': '네. 게임은 오프라인에서 할 수 있습니다. 구매하거나 구매를 복원할 때만 Google Play 연결이 필요합니다.',
      'ma.shots.title': '게임 화면',
      'ma.shot.spot': '틀린 그림 찾기',
      'ma.shot.map': '자와 컴퍼스로 자리 찾기',
      'ma.shot.slide': '밀어서 맞추는 사진',
      'ma.shot.memory': '장마다 열리는 추억 장면',
      'ma.faq5.q': '앱을 다시 설치하거나 휴대폰을 바꾸면 진행 기록이 남나요?',
      'ma.faq5.a': '앱을 삭제하거나 앱 데이터를 지우면 기기의 저장 파일도 함께 삭제됩니다. 기기의 Android 백업(Google 계정 백업)이 켜져 있으면 앱을 다시 설치하거나 새 기기로 옮길 때 진행을 되살릴 수 있습니다. 삭제하거나 옮기기 전에 백업 설정을 확인해 주세요.',
      'ma.faq6.q': '구매했는데 2장 이후가 열리지 않아요.',
      'ma.faq6.html': '구매에 사용한 Google 계정으로 Google Play에 로그인했는지 확인하고, 게임 설정의 ‘구매 복원’을 눌러 주세요. 그래도 열리지 않으면 Google Play 주문번호(GPA.로 시작)를 <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>으로 보내 주세요. 카드 번호 같은 결제 정보는 보내지 마세요.',
      'ma.faq7.q': '오류를 발견했어요. 어떻게 알려 드리면 되나요?',
      'ma.faq7.html': '기기 모델, Android 버전, 게임 버전, 오류가 생기기까지의 과정을 화면 캡처와 함께 <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>으로 보내 주세요.',
      'ma.faq8.q': '개인정보는 어떻게 처리되나요?',
      'ma.faq8.html': '<a href="privacy/">엄마의 사진첩 개인정보처리방침</a>에서 자세히 볼 수 있습니다.',
      'ma.foot.privacy': '엄마의 사진첩 개인정보처리방침',
      /* Grandma's Story Detail */
      'gm.title': '그날의 조각들: 할머니의 이야기 | 이어하기 스튜디오',
      'gm.desc': '할머니가 남긴 낡은 지도와 그림 쪽지를 따라 마을을 걸으며 퍼즐을 풀고 열 가지 추억을 찾는 이야기 퍼즐 그날의 조각들: 할머니의 이야기.',
      'gm.badge': '그날의 조각들 시리즈',
      'gm.soon': 'Google Play 출시 준비 중',
      'gm.name': '할머니의 이야기',
      'gm.status': '이야기 퍼즐 · 6~10세',
      'gm.hook': '할머니가 어렸을 때, 이 마을은 어떤 모습이었을까요?',
      'gm.pitch': '낡은 지도와 그림 쪽지를 따라 마을을 걸으며, 퍼즐을 풀고 열 가지 추억을 찾아요',
      'gm.about.title': '게임 소개',
      'gm.about.lead': '할머니가 남긴 낡은 지도와 그림 쪽지를 펼쳐 보세요. 1960~70년대 작은 마을에서, 어린 할머니와 친구들이 함께 놀던 자리를 찾아갑니다. 한국어, English, 日本語, 简体中文, 繁體中文을 지원합니다.',
      'gm.feat1.title': '백 가지 놀이, 열 장의 이야기',
      'gm.feat1.desc': '틀린 그림 찾기, 조각 맞추기, 길 찾기, 수 나누기, 접기, 자와 컴퍼스로 자리 찾기까지 100가지 놀이가 열 장에 걸쳐 펼쳐집니다.',
      'gm.feat2.title': '장마다 열리는 추억 장면',
      'gm.feat2.desc': '장마다 찾은 물건으로 어린 할머니의 추억 장면이 펼쳐집니다. 열 장면이 모이면 그해 여름의 이야기가 보여요.',
      'gm.feat3.title': '틀려도 괜찮아요',
      'gm.feat3.desc': '시간 제한도 벌칙도 없습니다. 막히면 그림 도움으로 한 걸음씩 나아갈 수 있어요.',
      'gm.info.title': '알아 두세요',
      'gm.info1.title': '1장은 무료, 광고 없음',
      'gm.info1.desc': '1장의 열 문제와 첫 번째 추억 장면은 무료입니다. 그 뒤는 한 번 구매하면 2~10장이 모두 열리며, 광고는 없습니다.',
      'gm.info2.title': '계정 없이 바로 시작',
      'gm.info2.desc': '회원가입이나 로그인이 없습니다. 게임 진행 기록은 기기 안에 저장되며 개발자에게 전송되지 않습니다.',
      'gm.info3.title': '문의와 개인정보',
      'gm.info3.html': '문의는 <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>으로 보내 주세요. 자세한 내용은 <a href="privacy/">할머니의 이야기 개인정보처리방침</a>에서 볼 수 있습니다.',
      'gm.faq.title': '자주 묻는 질문',
      'gm.faq1.q': '회원가입이나 로그인이 필요한가요?',
      'gm.faq1.a': '아니요. 회원가입과 로그인 없이 이용합니다.',
      'gm.faq2.q': '무료로 어디까지 할 수 있나요?',
      'gm.faq2.a': '1장의 열 문제와 첫 번째 추억 장면까지 무료입니다. 2~10장 전체 이야기는 한 번 구매하면 열립니다. 가격은 Google Play에서 확인할 수 있습니다.',
      'gm.faqT.q': '시간 제한이 있나요? 틀리면 어떻게 되나요?',
      'gm.faqT.a': '시간 제한도 벌칙도 없습니다. 틀려도 다시 해 볼 수 있고, 막히면 그림 도움을 볼 수 있어요.',
      'gm.faq3.q': '광고가 나오나요?',
      'gm.faq3.a': '아니요. 이 게임에는 광고가 없습니다.',
      'gm.faq4.q': '게임 진행 기록은 어디에 저장되나요?',
      'gm.faq4.a': '진행과 설정, 구매 여부는 기기 안의 게임 저장 파일에 기록됩니다. 개발자에게 전송되지 않기 때문에 개발자가 저장 기록을 확인하거나 대신 복구해 드릴 수 없습니다.',
      'gm.faq5.q': '앱을 다시 설치하거나 휴대폰을 바꾸면 진행 기록이 남나요?',
      'gm.faq5.a': '앱을 삭제하거나 앱 데이터를 지우면 기기의 저장 파일도 함께 삭제됩니다. 기기의 Android 백업(Google 계정 백업)이 켜져 있으면 앱을 다시 설치하거나 새 기기로 옮길 때 진행을 되살릴 수 있습니다. 삭제하거나 옮기기 전에 백업 설정을 확인해 주세요.',
      'gm.faq6.q': '구매했는데 2장 이후가 열리지 않아요.',
      'gm.faq6.html': '구매에 사용한 Google 계정으로 Google Play에 로그인했는지 확인하고, 게임 설정의 ‘구매 복원’을 눌러 주세요. 그래도 열리지 않으면 Google Play 주문번호(GPA.로 시작)를 <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>으로 보내 주세요. 카드 번호 같은 결제 정보는 보내지 마세요.',
      'gm.faq7.q': '오류를 발견했어요. 어떻게 알려 드리면 되나요?',
      'gm.faq7.html': '기기 모델, Android 버전, 게임 버전, 오류가 생기기까지의 과정을 화면 캡처와 함께 <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>으로 보내 주세요.',
      'gm.faq8.q': '개인정보는 어떻게 처리되나요?',
      'gm.faq8.html': '<a href="privacy/">할머니의 이야기 개인정보처리방침</a>에서 자세히 볼 수 있습니다.',
      'gm.foot.privacy': '할머니의 이야기 개인정보처리방침'
    },
    en: {
      'skip': 'Skip to content',
      'brand.aria': 'AgainWard Studio Home',
      'brand.sub': 'Seoul Indie Studio',
      'nav.aria': 'Primary navigation',
      'nav.games': 'Games',
      'nav.studio': 'Studio',
      'nav.contact': 'Contact',
      'lang.aria': 'Language selection',
      'back.games': '← All Games',

      /* Home */
      'home.title': 'AgainWard Studio | Independent Game Studio in Seoul',
      'home.desc': 'AgainWard Studio is an independent game developer in Seoul. Explore TongTong Alchemy on Google Play and our upcoming Pieces of Those Days story puzzle series.',
      'home.eyebrow': 'SEOUL INDEPENDENT GAME STUDIO',
      'home.headline': 'We craft games you always want to pick back up.',
      'home.chip.store': 'Google Play',
      'home.chip.langs': '5 Languages',
      'home.chip.nologin': 'No Sign-Up Needed',

      'home.tt.badge': 'Out Now on Google Play',
      'home.tt.genre': 'Arcade · Brick-Breaker Roguelite',
      'home.tt.title': 'TongTong Alchemy',
      'home.tt.hook': 'Big Adventures in a Tiny Workshop',
      'home.tt.desc': 'Bounce orbs to shatter incoming monsters and combine 15 alchemy powers in a snappy one-handed roguelite.',
      'home.tt.ctaPlay': 'Get it on Google Play',
      'home.tt.ctaMore': 'Explore Game',
      'home.tt.alt': 'The little alchemist from TongTong Alchemy',
      'home.tt.gameplayAlt': 'Gameplay showing the alchemist’s orbs bouncing toward enemies',

      'home.album.badge': 'Coming Soon',
      'home.album.genre': 'Story Puzzle',
      'home.album.series': 'Pieces of Those Days',
      'home.album.title': "Mom's Photo Album",
      'home.album.desc': "Mom's childhood preserved in a faded summer photograph. Piece together the story behind the last empty frame.",
      'home.album.more': 'Explore Game',
      'home.album.alt': 'Three smiling children in a faded summer photograph',

      'home.grandma.badge': 'Coming Soon',
      'home.grandma.genre': 'Story Puzzle',
      'home.grandma.series': "Grandma's Story",
      'home.grandma.title': 'Pieces of Those Days',
      'home.grandma.desc': 'What did this village look like when Grandma was a child?',
      'home.grandma.alt': 'Grandma and two children unfolding an illustrated village map together',

      'home.office.badge': 'In Development',
      'home.office.genre': 'Accounting Simulation',
      'home.office.title': 'Balance Before Clock-Out',
      'home.office.desc': 'Another bright morning begins in the accounting department.',
      'home.office.alt': 'Sunlit modern office with empty desks',

      'home.studio.kicker': 'THE STUDIO',
      'home.studio.title': 'AgainWard Studio',
      'home.studio.bio': 'An independent game studio in Seoul building mobile and online games—from one-handed arcades to warm family story puzzles crafted to be played at your own pace.',
      'home.contact.biz': 'Business & Partnerships',
      'home.contact.sup': 'Player Support',

      'home.val1.title': 'Instant Play, No Sign-Up',
      'home.val1.desc': 'No mandatory accounts or logins. Your progress stays safely on your device so you can jump right in.',
      'home.val2.title': 'Player-Respectful Design',
      'home.val2.desc': 'No intrusive forced ads. Rewarded ads only appear when you tap, and our story puzzles are completely ad-free.',
      'home.val3.title': 'Available in 5 Languages',
      'home.val3.desc': 'Available in Korean, English, Japanese, Simplified Chinese, and Traditional Chinese.',

      'legal.aria': 'Privacy Policies',
      'legal.studio': 'Studio Privacy Policy',
      'legal.tt': 'TongTong Alchemy',
      'legal.grandma': "Grandma's Story",
      'legal.album': "Mom's Photo Album",

      /* Business info */
      'biz.title': 'Business Information',
      'biz.name.l': 'Company Name',
      'biz.rep.l': 'Representative',
      'biz.reg.l': 'Business Reg. No.',
      'biz.reg.link': 'Verify business registration',
      'biz.mail.l': 'Mail-Order Sales Reg. No.',
      'biz.mail.v': 'No. 2026-Seoul Guro-2027 (Reported to: Guro-gu Office, Seoul)',
      'biz.email.l': 'Email',
      'biz.host.l': 'Hosting Provider',
      'biz.addr.l': 'Address',
      'biz.addr.v': 'B36-ga-6-ho, 207 Gurojungang-ro, Guro-gu, Seoul, 08216, Republic of Korea',

      /* TongTong Detail */
      'tt.title': 'TongTong Alchemy | AgainWard Studio',
      'tt.desc': 'Bounce orbs to defeat monsters and draft alchemy upgrades in TongTong Alchemy, a one-handed brick-breaker roguelite on Google Play.',
      'tt.badge': 'Out Now on Google Play',
      'tt.status': 'Arcade · All ages',
      'tt.name': 'TongTong Alchemy',
      'tt.hook': 'Big Adventures in a Tiny Workshop',
      'tt.pitch': 'A brick-breaker roguelite where you bounce orbs, smash enemies, and draft alchemy upgrades every run.',
      'tt.cta': 'Get it on Google Play',
      'tt.about.title': 'About the Game',
      'tt.about.lead': 'Monsters are marching into the little alchemist’s cozy workshop. Aim and bounce your orbs off the walls to clear advancing enemies before they reach the line. Supports 한국어, English, 日本語, 简体中文, and 繁體中文.',
      'tt.feat1.title': 'Effortless One-Handed Play',
      'tt.feat1.desc': 'Drag to aim and release to launch a stream of orbs. The aiming guide previews your first wall bounce for crisp, satisfying shots.',
      'tt.feat2.title': 'Fresh Builds Every Run',
      'tt.feat2.desc': 'Choose from 15 alchemy powers—Flame, Pierce, Clone, Blast, Chain, Poison, Freeze, and more—and level up three synergies per run.',
      'tt.feat3.title': 'Five Regions & Endless Mode',
      'tt.feat3.desc': 'Face unique regional rules, distinct enemy waves, and 20 bosses with varied attack patterns. Clear a region to unlock Endless Mode.',
      'tt.info.title': 'Good to Know',
      'tt.info1.title': 'No Account Required',
      'tt.info1.desc': 'No sign-up or login needed. Game progress is stored locally on your device and is never sent to the developer.',
      'tt.info2.title': 'Optional Ads Only',
      'tt.info2.desc': 'Rewarded ads are shown only when you intentionally press the button to watch one.',
      'tt.info3.title': 'Support & Privacy',
      'tt.info3.html': 'Email <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a> for help. See the <a href="privacy/#en">TongTong Alchemy Privacy Policy</a> for full details.',
      'tt.faq.title': 'Frequently Asked Questions',
      'tt.faq1.q': 'Do I need to create an account or log in?',
      'tt.faq1.a': 'No. You can play right away with no sign-up or login.',
      'tt.faq2.q': 'Where is my game progress saved?',
      'tt.faq2.a': 'Your progress, currencies, settings, and purchase status are saved locally on your device. Because nothing is transmitted to us, the developer cannot view or manually restore save files.',
      'tt.faq3.q': 'Will my progress remain if I reinstall or switch phones?',
      'tt.faq3.a': 'Uninstalling the app or clearing app data removes the local save file. If Android Backup (Google account backup) is enabled on your device, your progress can be restored when reinstalling or moving to a new phone. Please check your backup settings beforehand.',
      'tt.faq4.q': 'When do ads appear?',
      'tt.faq4.a': 'Only rewarded ads (via Google AdMob) appear, and strictly when you choose to press the ad button.',
      'tt.faq5.q': 'I watched an ad but didn’t receive my reward.',
      'tt.faq5.html': 'Please check your internet connection. If the issue persists, email <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a> with the date/time, device model, Android version, and game version.',
      'tt.faq6.q': 'I purchased the Golden Seal, but it hasn’t been applied.',
      'tt.faq6.html': 'Make sure you are signed into Google Play with the account used for the purchase and restart the game while connected to the internet. If it still doesn’t appear, email your Google Play order number (starts with GPA.) to <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>. Please never send payment details such as card numbers.',
      'tt.faq7.q': 'How do I report a bug?',
      'tt.faq7.html': 'Send your device model, Android version, game version, steps to reproduce, and screenshots to <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>.',
      'tt.faq8.q': 'How is my privacy handled?',
      'tt.faq8.html': 'Please read the full <a href="privacy/#en">TongTong Alchemy Privacy Policy</a>.',
      'tt.foot.privacy': 'TongTong Alchemy Privacy Policy',

      /* Mom's Album Detail */
      'ma.title': "Pieces of Those Days: Mom's Photo Album | AgainWard Studio",
      'ma.desc': "The last frame in Mom's old photo album is empty. Observe, place, and connect illustrated puzzles to follow a warm childhood story in Pieces of Those Days: Mom's Photo Album.",
      'ma.badge': 'Pieces of Those Days Series',
      'ma.status': 'Story Puzzle · Ages 7–12',
      'ma.name': "Mom's Photo Album",
      'ma.hook': "Mom's childhood preserved in a faded summer photograph",
      'ma.pitch': 'Follow Mom\'s childhood through 100 cozy story puzzles.',
      'ma.soon': 'Coming Soon to Google Play',
      'ma.about.title': 'About the Game',
      'ma.about.lead': 'Open Mom’s old photo album—where the very last slot is still empty. Follow a warm summer day in the 1990s with young Mom (Seoyeon) and her friends Doyun and Narae as they capture photos, sketches, and little notes together. Supports 한국어, English, 日本語, 简体中文, and 繁體中文.',
      'ma.feat1.title': '10 Chapters, 100 Puzzles',
      'ma.feat1.desc': 'Enjoy 80 story puzzles that advance the tale plus 20 optional bonus puzzles to revisit anytime across ten chapters.',
      'ma.feat2.title': 'Look, Place, and Connect',
      'ma.feat2.desc': 'Spot the difference, rebuild photos, pour water, slide pieces, fold and mirror shapes, and find places with a ruler and compass.',
      'ma.feat3.title': 'Gentle 3-Step Hints',
      'ma.feat3.desc': 'Hints unfold in three gentle steps without erasing placed pieces or solving the puzzle for you—so kids can finish proudly on their own.',
      'ma.info.title': 'Good to Know',
      'ma.info1.title': 'Chapter 1 Free, Zero Ads',
      'ma.info1.desc': 'All 10 puzzles and the ending scene of Chapter 1 are free. A single one-time purchase unlocks Chapters 2–10, with no ads anywhere.',
      'ma.info2.title': 'No Account Required',
      'ma.info2.desc': 'No sign-up or login needed. Progress stays safely on your device and is never sent to the developer.',
      'ma.info3.title': 'Support & Privacy',
      'ma.info3.html': 'Email <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a> for help. See the <a href="privacy/#en">Mom’s Photo Album Privacy Policy</a> for details.',
      'ma.faq.title': 'Frequently Asked Questions',
      'ma.faq1.q': 'Do I need to create an account or log in?',
      'ma.faq1.a': 'No. You can play right away with no sign-up or login.',
      'ma.faq2.q': 'How much can I play for free?',
      'ma.faq2.a': 'All 10 puzzles and the closing scene of Chapter 1 are free. A single one-time purchase unlocks Chapters 2–10. Local pricing is shown on Google Play.',
      'ma.faq3.q': 'Are there any ads?',
      'ma.faq3.a': 'No. This game contains zero ads.',
      'ma.faq4.q': 'Where is my game progress saved?',
      'ma.faq4.a': 'Your progress, settings, and unlock status are stored locally on your device. Because nothing is sent to us, the developer cannot inspect or manually restore save files.',
      'ma.faqO.q': 'Can I play without an internet connection?',
      'ma.faqO.a': 'Yes. The game plays offline. A Google Play connection is only needed to make or restore a purchase.',
      'ma.shots.title': 'Screenshots',
      'ma.shot.spot': 'Spot the difference',
      'ma.shot.map': 'Find the spot with ruler and compass',
      'ma.shot.slide': 'Slide the photo back together',
      'ma.shot.memory': 'A memory in every chapter',
      'ma.faq5.q': 'Will my progress remain if I reinstall or switch phones?',
      'ma.faq5.a': 'Uninstalling the app or clearing app data deletes the local save file. If Android Backup (Google account backup) is enabled, your progress can be restored when reinstalling or switching phones. Please check your backup settings beforehand.',
      'ma.faq6.q': 'I purchased the full game, but Chapters 2–10 are still locked.',
      'ma.faq6.html': 'Make sure you are signed into Google Play with the account used to purchase, then tap “Restore Purchase” in the in-game settings. If it remains locked, email your Google Play order number (starts with GPA.) to <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>. Please never send card numbers or payment credentials.',
      'ma.faq7.q': 'How do I report a bug?',
      'ma.faq7.html': 'Send your device model, Android version, game version, steps leading up to the issue, and screenshots to <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>.',
      'ma.faq8.q': 'How is my privacy handled?',
      'ma.faq8.html': 'Please read the full <a href="privacy/#en">Mom’s Photo Album Privacy Policy</a>.',
      'ma.foot.privacy': "Mom's Photo Album Privacy Policy",
      /* Grandma's Story Detail */
      'gm.title': "Pieces of Those Days: Grandma's Story | AgainWard Studio",
      'gm.desc': "Follow Grandma's old map through a small village, solve puzzles, and find ten memories in Pieces of Those Days: Grandma's Story, a story puzzle for families.",
      'gm.badge': "Grandma's Story",
      'gm.soon': 'Coming Soon to Google Play',
      'gm.name': 'Pieces of Those Days',
      'gm.status': 'Story Puzzle · Ages 6–10',
      'gm.hook': 'What did this village look like when Grandma was a child?',
      'gm.pitch': 'Follow an old map and picture notes through a small village, solve puzzles, and find ten memories.',
      'gm.about.title': 'About the Game',
      'gm.about.lead': 'Unfold the old map and picture notes Grandma left behind. In a small village of the 1960s and ’70s, find the places where young Grandma and her friends used to play. Supports 한국어, English, 日本語, 简体中文, and 繁體中文.',
      'gm.feat1.title': '100 Puzzles, 10 Chapters',
      'gm.feat1.desc': 'Spot the difference, assemble pieces, find paths, share numbers, fold paper, and place points with a ruler and compass—100 puzzles across ten chapters.',
      'gm.feat2.title': 'A Memory in Every Chapter',
      'gm.feat2.desc': 'The objects you find in each chapter unlock a scene from young Grandma’s memories. Collect all ten to see the story of that summer.',
      'gm.feat3.title': 'It\'s OK to Get It Wrong',
      'gm.feat3.desc': 'No time limits and no penalties. If you get stuck, picture hints help you one step at a time.',
      'gm.info.title': 'Good to Know',
      'gm.info1.title': 'Chapter 1 Free, Zero Ads',
      'gm.info1.desc': 'All 10 puzzles and the first memory scene of Chapter 1 are free. A single one-time purchase unlocks Chapters 2–10, with no ads anywhere.',
      'gm.info2.title': 'No Account Required',
      'gm.info2.desc': 'No sign-up or login needed. Progress stays safely on your device and is never sent to the developer.',
      'gm.info3.title': 'Support & Privacy',
      'gm.info3.html': 'Email <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a> for help. See the <a href="privacy/#en">Grandma’s Story Privacy Policy</a> for details.',
      'gm.faq.title': 'Frequently Asked Questions',
      'gm.faq1.q': 'Do I need to create an account or log in?',
      'gm.faq1.a': 'No. You can play right away with no sign-up or login.',
      'gm.faq2.q': 'How much can I play for free?',
      'gm.faq2.a': 'All 10 puzzles and the first memory scene of Chapter 1 are free. A single one-time purchase unlocks Chapters 2–10. Local pricing is shown on Google Play.',
      'gm.faqT.q': 'Is there a time limit? What happens if I get it wrong?',
      'gm.faqT.a': 'There are no time limits and no penalties. You can try again as often as you like, and picture hints are there if you get stuck.',
      'gm.faq3.q': 'Are there any ads?',
      'gm.faq3.a': 'No. This game contains zero ads.',
      'gm.faq4.q': 'Where is my game progress saved?',
      'gm.faq4.a': 'Your progress, settings, and unlock status are stored locally on your device. Because nothing is sent to us, the developer cannot inspect or manually restore save files.',
      'gm.faq5.q': 'Will my progress remain if I reinstall or switch phones?',
      'gm.faq5.a': 'Uninstalling the app or clearing app data deletes the local save file. If Android Backup (Google account backup) is enabled, your progress can be restored when reinstalling or switching phones. Please check your backup settings beforehand.',
      'gm.faq6.q': 'I purchased the full game, but Chapters 2–10 are still locked.',
      'gm.faq6.html': 'Make sure you are signed into Google Play with the account used to purchase, then tap “Restore Purchase” in the in-game settings. If it remains locked, email your Google Play order number (starts with GPA.) to <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>. Please never send card numbers or payment credentials.',
      'gm.faq7.q': 'How do I report a bug?',
      'gm.faq7.html': 'Send your device model, Android version, game version, steps leading up to the issue, and screenshots to <a href="mailto:support@againwardstudio.com">support@againwardstudio.com</a>.',
      'gm.faq8.q': 'How is my privacy handled?',
      'gm.faq8.html': 'Please read the full <a href="privacy/#en">Grandma’s Story Privacy Policy</a>.',
      'gm.foot.privacy': 'Grandma\'s Story Privacy Policy'
    }
  };

  function detectLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('lang');
      if (q === 'ko' || q === 'en') return q;
    } catch (e) {}

    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'ko' || saved === 'en') return saved;
    } catch (e) {}

    var navLang = (navigator.language || navigator.userLanguage || 'ko').toLowerCase();
    return navLang.indexOf('ko') === 0 ? 'ko' : 'en';
  }

  function applyLang(lang, persist) {
    var dict = DICT[lang] || DICT.ko;
    document.documentElement.lang = lang;

    var pageKey = document.body.getAttribute('data-page');
    if (pageKey) {
      if (dict[pageKey + '.title']) document.title = dict[pageKey + '.title'];
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && dict[pageKey + '.desc']) {
        metaDesc.setAttribute('content', dict[pageKey + '.desc']);
      }
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    document.querySelectorAll('[data-src-ko]').forEach(function (el) {
      var source = el.getAttribute(lang === 'en' ? 'data-src-en' : 'data-src-ko');
      if (source && el.getAttribute('src') !== source) el.setAttribute('src', source);
    });

    document.querySelectorAll('[data-href-ko]').forEach(function (el) {
      var target = el.getAttribute(lang === 'en' ? 'data-href-en' : 'data-href-ko');
      if (target) el.setAttribute('href', target);
    });

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      var isCurrent = btn.getAttribute('data-set-lang') === lang;
      btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    });

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {}
      try {
        var url = new URL(window.location.href);
        if (url.searchParams.has('lang')) {
          url.searchParams.set('lang', lang);
          window.history.replaceState(null, '', url.toString());
        }
      } catch (e) {}
    }
  }

  document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-set-lang'), true);
    });
  });

  applyLang(detectLang(), false);
})();
