/* build.py가 만든 파일입니다. games.json이나 site/에서 고쳐 주세요. */
(function () {
  var STORAGE_KEY = 'aw_lang';

  var DICT = {
    "ko": {
      "skip": "본문으로",
      "brand.aria": "이어하기 스튜디오 홈",
      "brand.sub": "이어하기 스튜디오",
      "nav.aria": "주요 메뉴",
      "nav.games": "게임",
      "nav.studio": "스튜디오",
      "nav.contact": "문의",
      "lang.aria": "언어 선택",
      "back.games": "← 게임 목록",
      "home.title": "이어하기 스튜디오 | AgainWard Studio",
      "home.eyebrow": "서울 독립 게임 개발사",
      "home.headline": "잠깐 멈췄다 다시 이어 하고 싶은 게임을 만듭니다.",
      "home.studio.kicker": "THE STUDIO",
      "home.studio.title": "이어하기 스튜디오",
      "home.studio.bio": "서울에서 모바일·온라인 게임을 만드는 독립 개발사입니다. 한 손으로 즐기는 아케이드부터 가족의 기억을 따라가는 퍼즐까지, 다양한 방식으로 플레이어를 만납니다.",
      "home.contact.biz": "사업 · 협업",
      "home.contact.sup": "플레이어 지원",
      "home.val1.title": "계정 없이 바로 시작",
      "home.val1.desc": "복잡한 회원가입이나 강제 로그인 없이 기기에서 곧바로 플레이할 수 있습니다.",
      "home.val2.title": "플레이어를 존중하는 설계",
      "home.val2.desc": "강제 전면 광고는 넣지 않습니다. 보상형 광고는 누를 때만 보여 드리고, 이야기 퍼즐에는 광고가 없습니다.",
      "home.val3.title": "5개 언어 지원",
      "home.val3.desc": "한국어, English, 日本語, 简体中文, 繁體中文으로 즐길 수 있습니다.",
      "legal.aria": "개인정보처리방침",
      "legal.games": "게임별 개인정보처리방침",
      "legal.studio": "스튜디오 개인정보처리방침",
      "biz.title": "사업자 정보",
      "biz.name.l": "상호",
      "biz.rep.l": "대표자",
      "biz.reg.l": "사업자등록번호",
      "biz.reg.link": "사업자정보 확인",
      "biz.mail.l": "통신판매업 신고번호",
      "biz.mail.v": "제 2026-서울구로-2027 호 (신고기관: 서울특별시 구로구)",
      "biz.email.l": "전자우편",
      "biz.host.l": "호스팅서비스 제공자",
      "biz.addr.l": "주소",
      "biz.addr.v": "서울특별시 구로구 구로중앙로 207, B1층 B36-가6호(구로동, 오퍼스1)",
      "status.live": "Google Play 출시",
      "status.soon": "출시 준비 중",
      "cta.play": "Google Play에서 받기",
      "cta.intro": "게임 소개",
      "cta.shots": "게임 화면 보기",
      "sec.about": "게임 소개",
      "sec.shots": "게임 화면",
      "sec.info": "알아 두세요",
      "sec.faq": "자주 묻는 질문",
      "info.account.title": "계정 없이 바로 시작",
      "info.account.desc": "회원가입이나 로그인이 없습니다. 게임 진행 기록은 기기 안에 저장되며 개발자에게 전송되지 않습니다. 한국어, English, 日本語, 简体中文, 繁體中文을 지원합니다.",
      "info.contact.title": "문의와 개인정보",
      "g.tongtong.title": "통통연금술 | 이어하기 스튜디오",
      "g.tongtong.name": "통통연금술",
      "g.tongtong.desc": "구슬을 튕겨 적을 부수고, 연성을 골라 강해지는 벽돌깨기 로그라이트 통통연금술. Google Play에서 만나 보세요.",
      "g.tongtong.alt": "구슬을 튕기는 꼬마 연금술사와 몬스터들",
      "g.tongtong.policy": "통통연금술 개인정보처리방침",
      "g.tongtong.meta": "벽돌깨기 로그라이트",
      "g.tongtong.summary": "구슬을 튕겨 적을 부수고, 15가지 연성을 조합해 강해지는 한 손 아케이드 게임.",
      "g.tongtong.hook": "작은 공방의 커다란 모험",
      "g.tongtong.pitch": "구슬을 튕겨 적을 부수고, 연성을 골라 강해지는 벽돌깨기 로그라이트",
      "g.tongtong.lead": "꼬마 연금술사의 작은 공방에 몬스터가 몰려옵니다. 구슬을 쏘아 벽에 튕기고, 한 줄씩 내려오는 적을 선에 닿기 전에 부수세요.",
      "g.tongtong.status_line": "벽돌깨기 로그라이트 · 전체이용가",
      "g.popbrew.title": "통통연금술: 마법의 솥 | 이어하기 스튜디오",
      "g.popbrew.name": "마법의 솥",
      "g.popbrew.desc": "마법의 솥에서 동료를 연성하고 합성해 출격시키세요. 여섯 동료와 함께 30개의 성문을 돌파하는 전략 게임 통통연금술: 마법의 솥.",
      "g.popbrew.alt": "마법의 솥을 젓는 꼬마 연금술사와 동료들",
      "g.popbrew.policy": "마법의 솥 개인정보처리방침",
      "g.popbrew.meta": "통통연금술 시리즈 · 전략 합성",
      "g.popbrew.summary": "솥에서 동료를 연성하고 합성해, 30개의 성문을 돌파하는 원정을 떠나세요.",
      "g.popbrew.hook": "마지막 관측소까지, 작은 연금술사의 원정",
      "g.popbrew.pitch": "솥에서 여섯 동료를 연성하고 합성해 전장으로 출격시키는 전략 게임",
      "g.popbrew.lead": "숲길에서 마지막 관측소까지, 작은 연금술사의 원정이 시작됩니다. 골렘으로 앞을 지킬지, 원거리 공격에 힘을 실을지 골라 거점을 하나씩 돌파하세요.",
      "g.popbrew.status_line": "통통연금술 시리즈 · 전략 합성 · 전체이용가",
      "g.grandma.title": "그날의 조각들: 할머니의 이야기 | 이어하기 스튜디오",
      "g.grandma.name": "할머니의 이야기",
      "g.grandma.desc": "할머니가 남긴 낡은 지도와 그림 쪽지를 따라 마을을 걸으며 퍼즐을 풀고 열 가지 추억을 찾는 이야기 퍼즐 그날의 조각들: 할머니의 이야기.",
      "g.grandma.alt": "할머니와 아이가 함께 펼쳐 보는 지도",
      "g.grandma.policy": "할머니의 이야기 개인정보처리방침",
      "g.grandma.meta": "그날의 조각들 1편 · 이야기 퍼즐",
      "g.grandma.summary": "할머니가 어렸을 때, 이 마을은 어떤 모습이었을까요?",
      "g.grandma.hook": "할머니가 어렸을 때, 이 마을은 어떤 모습이었을까요?",
      "g.grandma.pitch": "낡은 지도와 그림 쪽지를 따라 마을을 걸으며, 퍼즐을 풀고 열 가지 추억을 찾아요",
      "g.grandma.lead": "할머니가 남긴 낡은 지도와 그림 쪽지를 펼쳐 보세요. 1960~70년대 작은 마을에서, 어린 할머니와 친구들이 함께 놀던 자리를 찾아갑니다.",
      "g.grandma.status_line": "그날의 조각들 1편 · 이야기 퍼즐 · 6~10세",
      "g.moms-album.title": "그날의 조각들: 엄마의 사진첩 | 이어하기 스튜디오",
      "g.moms-album.name": "엄마의 사진첩",
      "g.moms-album.desc": "엄마의 오래된 사진첩에 비어 있는 마지막 한 칸. 사진 속 장면을 살펴보고 맞추며 그날의 이야기를 따라가는 이야기 퍼즐 그날의 조각들: 엄마의 사진첩.",
      "g.moms-album.alt": "빛바랜 사진 속 세 아이",
      "g.moms-album.policy": "엄마의 사진첩 개인정보처리방침",
      "g.moms-album.meta": "그날의 조각들 2편 · 이야기 퍼즐",
      "g.moms-album.summary": "빛바랜 사진 한 장에 남은 엄마의 어린 시절. 비어 있는 마지막 한 칸의 이야기를 맞춰 보세요.",
      "g.moms-album.hook": "빛바랜 사진 한 장에 남은 엄마의 어린 시절",
      "g.moms-album.pitch": "1990년대 엄마의 어린 시절을 따라 사진첩을 펼치며 100가지 퍼즐과 추억을 찾아요",
      "g.moms-album.lead": "한 칸이 비어 있는 엄마의 오래된 사진첩을 함께 펼쳐 보세요. 1990년대 어느 여름날, 어린 시절의 엄마 ‘서연’과 친구들 ‘도윤’, ‘나래’가 사진기와 수첩을 들고 남긴 하루의 기록을 따라갑니다.",
      "g.moms-album.status_line": "그날의 조각들 2편 · 이야기 퍼즐 · 7~12세",
      "g.tongtong.feat1.t": "한 손으로 끝나는 조작",
      "g.tongtong.feat1.d": "화면을 끌어 방향을 잡고 손을 떼면 구슬이 줄지어 날아갑니다. 벽에 한 번 튕긴 뒤의 길까지 조준선이 보여 줍니다.",
      "g.tongtong.feat2.t": "판마다 달라지는 조합",
      "g.tongtong.feat2.d": "화염, 관통, 분신, 폭발, 연쇄, 독, 빙결 등 15가지 연성 가운데 세 가지를 골라 레벨을 올립니다.",
      "g.tongtong.feat3.t": "다섯 지역과 무한 모드",
      "g.tongtong.feat3.d": "지역마다 고유한 적과 규칙, 패턴이 다른 보스 20종이 기다립니다. 지역을 돌파하면 무한 모드가 열립니다.",
      "g.tongtong.info.t": "광고는 누를 때만",
      "g.tongtong.info.d": "보상형 광고는 이용자가 버튼을 눌렀을 때만 보여 드립니다. 황금 인장을 한 번 구매하면 광고를 보지 않고 보상을 받을 수 있습니다.",
      "info.account.t": "계정 없이 바로 시작",
      "info.account.d": "회원가입이나 로그인이 없습니다. 게임 진행 기록은 기기 안에 저장되며 개발자에게 전송되지 않습니다. 한국어, English, 日本語, 简体中文, 繁體中文을 지원합니다.",
      "g.tongtong.contact.t": "문의와 개인정보",
      "g.tongtong.contact.d": "문의는 <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>으로 보내 주세요. 자세한 내용은 <a href=\"privacy/\">통통연금술 개인정보처리방침<\/a>에서 볼 수 있습니다.",
      "g.tongtong.shot1": "방향을 잡고 튕기기",
      "g.tongtong.shot2": "판마다 고르는 연성",
      "g.tongtong.shot3": "패턴이 다른 보스",
      "g.tongtong.shot4": "공방 도구 챙기기",
      "faq.account.a": "아니요. 회원가입과 로그인 없이 이용합니다.",
      "faq.account.q": "회원가입이나 로그인이 필요한가요?",
      "faq.ads-rewarded.a": "이용자가 버튼을 눌렀을 때만 보는 보상형 광고(Google AdMob)입니다.",
      "faq.ads-rewarded.q": "광고는 언제 나오나요?",
      "faq.ad-reward-missing.a": "인터넷 연결을 확인해 주세요. 문제가 계속되면 발생한 날짜와 시간, 기기 모델, Android 버전, 게임 버전을 <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>으로 보내 주세요.",
      "faq.ad-reward-missing.q": "광고를 봤는데 보상을 받지 못했어요.",
      "g.tongtong.faq4.a": "구매에 사용한 Google 계정으로 Google Play에 로그인했는지 확인하고, 인터넷에 연결한 상태에서 게임을 다시 실행해 주세요. 그래도 적용되지 않으면 Google Play 주문번호(GPA.로 시작)를 <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>으로 보내 주세요. 카드 번호 같은 결제 정보는 보내지 마세요.",
      "g.tongtong.faq4.q": "황금 인장을 구매했는데 적용되지 않아요.",
      "faq.save.a": "진행과 설정 등은 기기 안의 게임 저장 파일에 기록됩니다. 개발자에게 전송되지 않기 때문에 개발자가 저장 기록을 확인하거나 대신 복구해 드릴 수 없습니다.",
      "faq.save.q": "게임 진행 기록은 어디에 저장되나요?",
      "faq.reinstall.a": "앱을 삭제하거나 앱 데이터를 지우면 기기에 저장된 진행 기록도 지워집니다. 앱을 다시 설치해도 진행 기록이 자동으로 복원된다는 보장은 없습니다. 저장 파일이 Android 백업에 포함됐다면 복원될 수 있으니 삭제하거나 기기를 바꾸기 전에 백업 설정을 확인해 주세요.",
      "faq.reinstall.q": "앱을 다시 설치하거나 휴대폰을 바꾸면 진행 기록이 남나요?",
      "faq.bug.a": "기기 모델, Android 버전, 게임 버전, 오류가 생기기까지의 과정을 화면 캡처와 함께 <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>으로 보내 주세요.",
      "faq.bug.q": "오류를 발견했어요. 어떻게 알려 드리면 되나요?",
      "g.tongtong.faq.privacy": "<a href=\"privacy/\">통통연금술 개인정보처리방침<\/a>에서 자세히 볼 수 있습니다.",
      "faq.privacy.q": "개인정보는 어떻게 처리되나요?",
      "series.tongtong.name": "통통연금술 시리즈",
      "series.tongtong.note": "같은 꼬마 연금술사가 나오는 다른 게임도 만나 보세요.",
      "g.popbrew.feat1.t": "솥에서 만나는 여섯 동료",
      "g.popbrew.feat1.d": "솥을 누르면 무작위 동료가 나타납니다. 같은 종류와 등급의 동료 둘을 겹치면 더 강한 동료로 합성됩니다.",
      "g.popbrew.feat2.t": "자리를 고를 시간은 넉넉하게",
      "g.popbrew.feat2.d": "출격할 동료를 전장으로 끄는 동안 시간이 느려집니다. 동료들은 자동으로 싸우니 그동안 다음 출격을 준비하세요.",
      "g.popbrew.feat3.t": "30개 스테이지와 도전 모드",
      "g.popbrew.feat3.d": "마지막 관측소에서 엔딩을 만나고, 오늘의 챌린지와 무한 원정에서 새로운 기록에 도전하세요.",
      "g.popbrew.info.t": "광고는 누를 때만",
      "g.popbrew.info.d": "보상형 광고는 이용자가 선택했을 때만 나옵니다. 황금 인장을 한 번 구매하면 광고 시청을 생략하고 3배속 전투가 열립니다.",
      "g.popbrew.contact.t": "문의와 개인정보",
      "g.popbrew.contact.d": "문의는 <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>으로 보내 주세요. 자세한 내용은 <a href=\"privacy/\">마법의 솥 개인정보처리방침<\/a>에서 볼 수 있습니다.",
      "g.popbrew.shot1": "솥에서 동료 연성하기",
      "g.popbrew.shot2": "동료 종류 바꾸기",
      "g.popbrew.shot3": "황금 대연성",
      "g.popbrew.shot4": "성문을 향해 돌파하기",
      "g.popbrew.faq2.a": "네. 모든 스테이지와 모드를 결제 없이 진행할 수 있습니다. 3배속 전투와 광고 생략은 황금 인장을 구매하면 이용할 수 있습니다.",
      "g.popbrew.faq2.q": "결제하지 않아도 끝까지 할 수 있나요?",
      "g.popbrew.faq5.a": "구매에 사용한 Google 계정으로 Google Play에 로그인했는지 확인하고, 인터넷에 연결한 상태에서 게임 설정의 ‘황금 인장 구매 복원’을 눌러 주세요. 그래도 적용되지 않으면 Google Play 주문번호(GPA.로 시작)를 <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>으로 보내 주세요. 카드 번호 같은 결제 정보는 보내지 마세요.",
      "g.popbrew.faq5.q": "황금 인장을 구매했는데 적용되지 않아요.",
      "g.popbrew.faq.privacy": "<a href=\"privacy/\">마법의 솥 개인정보처리방침<\/a>에서 자세히 볼 수 있습니다.",
      "g.grandma.feat1.t": "백 가지 놀이, 열 장의 이야기",
      "g.grandma.feat1.d": "틀린 그림 찾기, 조각 맞추기, 길 찾기, 수 나누기, 접기, 자와 컴퍼스로 자리 찾기까지 100가지 놀이가 열 장에 걸쳐 펼쳐집니다.",
      "g.grandma.feat2.t": "장마다 열리는 추억 장면",
      "g.grandma.feat2.d": "장마다 찾은 물건으로 어린 할머니의 추억 장면이 펼쳐집니다. 열 장면이 모이면 그해 여름의 이야기가 보여요.",
      "g.grandma.feat3.t": "틀려도 괜찮아요",
      "g.grandma.feat3.d": "시간 제한도 벌칙도 없습니다. 막히면 그림 도움으로 한 걸음씩 나아갈 수 있어요.",
      "g.grandma.info.t": "1장은 무료, 광고 없음",
      "g.grandma.info.d": "1장의 열 문제와 첫 번째 추억 장면은 무료입니다. 그 뒤는 한 번 구매하면 2~10장이 모두 열리며, 광고는 없습니다.",
      "g.grandma.contact.t": "문의와 개인정보",
      "g.grandma.contact.d": "문의는 <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>으로 보내 주세요. 자세한 내용은 <a href=\"privacy/\">할머니의 이야기 개인정보처리방침<\/a>에서 볼 수 있습니다.",
      "g.grandma.shot1": "틀린 그림 찾기",
      "g.grandma.shot2": "조각 맞추기",
      "g.grandma.shot3": "자와 컴퍼스로 자리 찾기",
      "g.grandma.shot4": "장마다 열리는 추억 장면",
      "g.grandma.faq2.a": "1장의 열 문제와 첫 번째 추억 장면까지 무료입니다. 2~10장 전체 이야기는 한 번 구매하면 열립니다. 가격은 Google Play에서 확인할 수 있습니다.",
      "g.grandma.faq2.q": "무료로 어디까지 할 수 있나요?",
      "faq.ads-none.a": "아니요. 이 게임에는 광고가 없습니다.",
      "faq.ads-none.q": "광고가 나오나요?",
      "g.grandma.faq4.a": "시간 제한도 벌칙도 없습니다. 틀려도 다시 해 볼 수 있고, 막히면 그림 도움을 볼 수 있어요.",
      "g.grandma.faq4.q": "시간 제한이 있나요? 틀리면 어떻게 되나요?",
      "g.grandma.faq5.a": "구매에 사용한 Google 계정으로 Google Play에 로그인했는지 확인하고, 게임 설정의 ‘구매 복원’을 눌러 주세요. 그래도 열리지 않으면 Google Play 주문번호(GPA.로 시작)를 <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>으로 보내 주세요. 카드 번호 같은 결제 정보는 보내지 마세요.",
      "g.grandma.faq5.q": "구매했는데 2장 이후가 열리지 않아요.",
      "g.grandma.faq.privacy": "<a href=\"privacy/\">할머니의 이야기 개인정보처리방침<\/a>에서 자세히 볼 수 있습니다.",
      "series.pieces.name": "그날의 조각들 시리즈",
      "series.pieces.note": "어느 편부터 시작해도 괜찮아요. 각 게임에 한 사람의 어린 시절 이야기가 담겨 있어요.",
      "g.moms-album.feat1.t": "열 장의 이야기, 백 개의 놀이",
      "g.moms-album.feat1.d": "이야기를 이어 가는 놀이 80개와 언제든 따로 즐기는 선택 놀이 20개가 열 장에 걸쳐 펼쳐집니다.",
      "g.moms-album.feat2.t": "보고, 놓고, 이어 보기",
      "g.moms-album.feat2.d": "틀린 그림 찾기, 사진 조각 맞추기, 물 따르기, 밀기 퍼즐, 대칭·접기, 자와 컴퍼스로 자리 찾기 등 여러 가지 놀이가 있습니다.",
      "g.moms-album.feat3.t": "막히면 단계별 도움",
      "g.moms-album.feat3.d": "도움은 세 단계로 나뉘어 있고, 이미 놓은 조각을 지우거나 대신 풀어 주지 않습니다. 아이가 스스로 끝까지 풀 수 있어요.",
      "g.moms-album.info.t": "한 번 구매로 끝까지, 광고 없음",
      "g.moms-album.info.d": "유료 앱 한 번 구매로 1~10장 전체 100가지 놀이를 모두 즐길 수 있습니다. 인앱 구매와 광고가 없습니다.",
      "g.moms-album.contact.t": "문의와 개인정보",
      "g.moms-album.contact.d": "문의는 <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>으로 보내 주세요. 자세한 내용은 <a href=\"privacy/\">엄마의 사진첩 개인정보처리방침<\/a>에서 볼 수 있습니다.",
      "g.moms-album.shot1": "틀린 그림 찾기",
      "g.moms-album.shot2": "자와 컴퍼스로 자리 찾기",
      "g.moms-album.shot3": "밀어서 맞추는 사진",
      "g.moms-album.shot4": "장마다 열리는 추억 장면",
      "g.moms-album.faq2.a": "아니요. 유료 앱으로 한 번 구매하면 1~10장 전체 이야기와 100가지 놀이가 모두 포함되어 있으며, 게임 안의 추가 결제나 구독은 없습니다. 가격은 Google Play에서 확인할 수 있습니다.",
      "g.moms-album.faq2.q": "추가 결제나 인앱 구매가 있나요?",
      "faq.offline.a": "네. 앱을 설치한 뒤에는 인터넷 연결 없이 처음부터 끝까지 완전히 오프라인으로 즐길 수 있습니다.",
      "faq.offline.q": "인터넷이 없어도 할 수 있나요?",
      "faq.rebuy.a": "아니요. 처음 구매한 Google 계정으로 Google Play에 로그인하면 추가 비용 없이 다시 설치할 수 있습니다. 설치나 환불과 관련해 도움이 필요하면 Google Play 주문번호(GPA.로 시작)와 함께 <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>으로 문의해 주세요. 카드 번호 같은 결제 정보는 보내지 마세요.",
      "faq.rebuy.q": "앱을 지웠거나 휴대폰을 바꿨는데 다시 구매해야 하나요?",
      "g.moms-album.faq.privacy": "<a href=\"privacy/\">엄마의 사진첩 개인정보처리방침<\/a>에서 자세히 볼 수 있습니다.",
      "home.desc": "서울의 독립 게임 개발사 이어하기 스튜디오의 모바일 게임. 통통연금술, 마법의 솥, 할머니의 이야기, 엄마의 사진첩."
    },
    "en": {
      "skip": "Skip to content",
      "brand.aria": "AgainWard Studio Home",
      "brand.sub": "Seoul Indie Studio",
      "nav.aria": "Primary navigation",
      "nav.games": "Games",
      "nav.studio": "Studio",
      "nav.contact": "Contact",
      "lang.aria": "Language selection",
      "back.games": "← All Games",
      "home.title": "AgainWard Studio | Independent Game Studio in Seoul",
      "home.eyebrow": "SEOUL INDEPENDENT GAME STUDIO",
      "home.headline": "We craft games you always want to pick back up.",
      "home.studio.kicker": "THE STUDIO",
      "home.studio.title": "AgainWard Studio",
      "home.studio.bio": "An independent game studio in Seoul building mobile and online games—from one-handed arcades to warm family story puzzles crafted to be played at your own pace.",
      "home.contact.biz": "Business & Partnerships",
      "home.contact.sup": "Player Support",
      "home.val1.title": "Instant Play, No Sign-Up",
      "home.val1.desc": "No mandatory accounts or logins. Your progress stays safely on your device so you can jump right in.",
      "home.val2.title": "Player-Respectful Design",
      "home.val2.desc": "No intrusive forced ads. Rewarded ads only appear when you tap, and our story puzzles are completely ad-free.",
      "home.val3.title": "Available in 5 Languages",
      "home.val3.desc": "Available in Korean, English, Japanese, Simplified Chinese, and Traditional Chinese.",
      "legal.aria": "Privacy Policies",
      "legal.games": "Game Privacy Policies",
      "legal.studio": "Studio Privacy Policy",
      "biz.title": "Business Information",
      "biz.name.l": "Company Name",
      "biz.rep.l": "Representative",
      "biz.reg.l": "Business Reg. No.",
      "biz.reg.link": "Verify business registration",
      "biz.mail.l": "Mail-Order Sales Reg. No.",
      "biz.mail.v": "No. 2026-Seoul Guro-2027 (Reported to: Guro-gu Office, Seoul)",
      "biz.email.l": "Email",
      "biz.host.l": "Hosting Provider",
      "biz.addr.l": "Address",
      "biz.addr.v": "B36-ga-6-ho, 207 Gurojungang-ro, Guro-gu, Seoul, 08216, Republic of Korea",
      "status.live": "Out Now on Google Play",
      "status.soon": "Coming Soon",
      "cta.play": "Get it on Google Play",
      "cta.intro": "About the Game",
      "cta.shots": "See Screenshots",
      "sec.about": "About the Game",
      "sec.shots": "Screenshots",
      "sec.info": "Good to Know",
      "sec.faq": "Frequently Asked Questions",
      "info.account.title": "No Account Required",
      "info.account.desc": "No sign-up or login needed. Progress stays on your device and is never sent to the developer. Supports 한국어, English, 日本語, 简体中文, and 繁體中文.",
      "info.contact.title": "Support & Privacy",
      "g.tongtong.title": "Tong-Tong Alchemy | AgainWard Studio",
      "g.tongtong.name": "Tong-Tong Alchemy",
      "g.tongtong.desc": "Bounce orbs to defeat monsters and draft alchemy upgrades in Tong-Tong Alchemy, a one-handed brick-breaker roguelite on Google Play.",
      "g.tongtong.alt": "The little alchemist bouncing orbs at a crowd of monsters",
      "g.tongtong.policy": "Tong-Tong Alchemy Privacy Policy",
      "g.tongtong.meta": "Brick-Breaker Roguelite",
      "g.tongtong.summary": "Bounce orbs to shatter incoming monsters and combine 15 alchemy powers in a snappy one-handed roguelite.",
      "g.tongtong.hook": "Big Adventures in a Tiny Workshop",
      "g.tongtong.pitch": "A brick-breaker roguelite where you bounce orbs, smash enemies, and draft alchemy upgrades every run.",
      "g.tongtong.lead": "Monsters are marching into the little alchemist’s cozy workshop. Aim and bounce your orbs off the walls to clear advancing enemies before they reach the line.",
      "g.tongtong.status_line": "Brick-Breaker Roguelite · All ages",
      "g.popbrew.title": "Popbrew: Cauldron March | AgainWard Studio",
      "g.popbrew.name": "Popbrew: Cauldron March",
      "g.popbrew.desc": "Brew six kinds of allies, merge them, and lead the charge through 30 stages in Popbrew: Cauldron March, a strategy game on Google Play.",
      "g.popbrew.alt": "The little alchemist stirring a magic cauldron, surrounded by allies",
      "g.popbrew.policy": "Popbrew: Cauldron March Privacy Policy",
      "g.popbrew.meta": "Tong-Tong Alchemy Series · Strategy Merge",
      "g.popbrew.summary": "Brew allies in a magic cauldron, merge them, and break through 30 gates.",
      "g.popbrew.hook": "A little alchemist’s march to the Grand Observatory",
      "g.popbrew.pitch": "A strategy game where you brew six kinds of allies, merge them, and send them into battle.",
      "g.popbrew.lead": "Your march begins on a forest path and ends at the Grand Alchemy Observatory. Send a Golem to guard the front line or bring in another ranged attacker, and take each camp one by one.",
      "g.popbrew.status_line": "Tong-Tong Alchemy Series · Strategy Merge",
      "g.grandma.title": "Pieces of Those Days: Grandma’s Story | AgainWard Studio",
      "g.grandma.name": "Grandma’s Story",
      "g.grandma.desc": "Follow Grandma's old map through a small village, solve puzzles, and find ten memories in Pieces of Those Days: Grandma's Story, a story puzzle for families.",
      "g.grandma.alt": "Grandma and two children unfolding an illustrated village map together",
      "g.grandma.policy": "Grandma’s Story Privacy Policy",
      "g.grandma.meta": "Pieces of Those Days, Part 1 · Story Puzzle",
      "g.grandma.summary": "What did this village look like when Grandma was a child?",
      "g.grandma.hook": "What did this village look like when Grandma was a child?",
      "g.grandma.pitch": "Follow an old map and picture notes through a small village, solve puzzles, and find ten memories.",
      "g.grandma.lead": "Unfold the old map and picture notes Grandma left behind. In a small village of the 1960s and ’70s, find the places where young Grandma and her friends used to play.",
      "g.grandma.status_line": "Pieces of Those Days, Part 1 · Story Puzzle · Ages 6–10",
      "g.moms-album.title": "Pieces of Those Days: Mom’s Photo Album | AgainWard Studio",
      "g.moms-album.name": "Mom’s Photo Album",
      "g.moms-album.desc": "The last frame in Mom's old photo album is empty. Observe, place, and connect illustrated puzzles to follow a warm childhood story in Pieces of Those Days: Mom's Photo Album.",
      "g.moms-album.alt": "Three smiling children in a faded summer photograph",
      "g.moms-album.policy": "Mom’s Photo Album Privacy Policy",
      "g.moms-album.meta": "Pieces of Those Days, Part 2 · Story Puzzle",
      "g.moms-album.summary": "Mom's childhood preserved in a faded summer photograph. Piece together the story behind the last empty frame.",
      "g.moms-album.hook": "Mom's childhood preserved in a faded summer photograph",
      "g.moms-album.pitch": "Follow Mom's childhood through 100 cozy story puzzles.",
      "g.moms-album.lead": "Open Mom’s old photo album—where the very last slot is still empty. Follow a warm summer day in the 1990s with young Mom (Seoyeon) and her friends Doyun and Narae as they capture photos, sketches, and little notes together.",
      "g.moms-album.status_line": "Pieces of Those Days, Part 2 · Story Puzzle · Ages 7–12",
      "g.tongtong.feat1.t": "Effortless One-Handed Play",
      "g.tongtong.feat1.d": "Drag to aim and release to launch a stream of orbs. The aiming guide previews your first wall bounce for crisp, satisfying shots.",
      "g.tongtong.feat2.t": "Fresh Builds Every Run",
      "g.tongtong.feat2.d": "Choose from 15 alchemy powers—Flame, Pierce, Clone, Blast, Chain, Poison, Freeze, and more—and level up three synergies per run.",
      "g.tongtong.feat3.t": "Five Regions & Endless Mode",
      "g.tongtong.feat3.d": "Face unique regional rules, distinct enemy waves, and 20 bosses with varied attack patterns. Clear a region to unlock Endless Mode.",
      "g.tongtong.info.t": "Optional Ads Only",
      "g.tongtong.info.d": "Rewarded ads are shown only when you press the button to watch one. With the one-time Golden Seal purchase, you can claim those rewards without ads.",
      "info.account.t": "No Account Required",
      "info.account.d": "No sign-up or login needed. Progress stays on your device and is never sent to the developer. Supports 한국어, English, 日本語, 简体中文, and 繁體中文.",
      "g.tongtong.contact.t": "Support & Privacy",
      "g.tongtong.contact.d": "Email <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a> for help. See the <a href=\"privacy/#en\">Tong-Tong Alchemy Privacy Policy<\/a> for details.",
      "g.tongtong.shot1": "Aim and bounce",
      "g.tongtong.shot2": "Pick your upgrades",
      "g.tongtong.shot3": "Bosses with their own patterns",
      "g.tongtong.shot4": "Equip workshop tools",
      "faq.account.a": "No. You can play right away with no sign-up or login.",
      "faq.account.q": "Do I need to create an account or log in?",
      "faq.ads-rewarded.a": "Only rewarded ads (via Google AdMob) appear, and strictly when you choose to press the ad button.",
      "faq.ads-rewarded.q": "When do ads appear?",
      "faq.ad-reward-missing.a": "Please check your internet connection. If the issue persists, email <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a> with the date/time, device model, Android version, and game version.",
      "faq.ad-reward-missing.q": "I watched an ad but didn’t receive my reward.",
      "g.tongtong.faq4.a": "Make sure you are signed into Google Play with the account used for the purchase and restart the game while connected to the internet. If it still doesn’t appear, email your Google Play order number (starts with GPA.) to <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>. Please never send payment details such as card numbers.",
      "g.tongtong.faq4.q": "I purchased the Golden Seal, but it hasn’t been applied.",
      "faq.save.a": "Your progress, settings, and other game data are stored locally on your device. Because nothing is sent to us, the developer cannot inspect or manually restore save files.",
      "faq.save.q": "Where is my game progress saved?",
      "faq.reinstall.a": "Uninstalling the app or clearing app data deletes the local save file. Reinstalling the game does not guarantee that your progress will return. Android may restore it if your save file was included in a backup. Check your backup settings before uninstalling or switching phones.",
      "faq.reinstall.q": "Will my progress remain if I reinstall or switch phones?",
      "faq.bug.a": "Send your device model, Android version, game version, steps leading up to the issue, and screenshots to <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>.",
      "faq.bug.q": "How do I report a bug?",
      "g.tongtong.faq.privacy": "Please read the full <a href=\"privacy/#en\">Tong-Tong Alchemy Privacy Policy<\/a>.",
      "faq.privacy.q": "How is my privacy handled?",
      "series.tongtong.name": "Tong-Tong Alchemy Series",
      "series.tongtong.note": "Meet the same little alchemist in another game.",
      "g.popbrew.feat1.t": "Six Allies from One Cauldron",
      "g.popbrew.feat1.d": "Tap the cauldron to brew a random ally. Drag two allies of the same kind and star rank together to merge them.",
      "g.popbrew.feat2.t": "Time to Choose Your Spot",
      "g.popbrew.feat2.d": "Time slows as you drag an ally onto the battlefield. Your allies fight on their own while you plan the next move.",
      "g.popbrew.feat3.t": "30 Stages and Challenge Modes",
      "g.popbrew.feat3.d": "Reach the observatory to see the ending, and chase new records in the Daily Challenge and Endless Expedition.",
      "g.popbrew.info.t": "Optional Ads Only",
      "g.popbrew.info.d": "Rewarded ads play only when you choose to watch one. The one-time Golden Seal purchase skips rewarded ads and unlocks 3× battle speed.",
      "g.popbrew.contact.t": "Support & Privacy",
      "g.popbrew.contact.d": "Email <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a> for help. See the <a href=\"privacy/#en\">Popbrew: Cauldron March Privacy Policy<\/a> for details.",
      "g.popbrew.shot1": "Brew an ally",
      "g.popbrew.shot2": "Switch an ally’s type",
      "g.popbrew.shot3": "Golden Brew",
      "g.popbrew.shot4": "Push toward the gate",
      "g.popbrew.faq2.a": "Yes. Every stage and mode can be played without paying. 3× battle speed and skipping ads come with the Golden Seal.",
      "g.popbrew.faq2.q": "Can I play the whole game without paying?",
      "g.popbrew.faq5.a": "Make sure you are signed into Google Play with the account used for the purchase, then tap “Restore Golden Seal Purchase” in the in-game settings while connected to the internet. If it still doesn’t appear, email your Google Play order number (starts with GPA.) to <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>. Please never send payment details such as card numbers.",
      "g.popbrew.faq5.q": "I purchased the Golden Seal, but it hasn’t been applied.",
      "g.popbrew.faq.privacy": "Please read the full <a href=\"privacy/#en\">Popbrew: Cauldron March Privacy Policy<\/a>.",
      "g.grandma.feat1.t": "100 Puzzles, 10 Chapters",
      "g.grandma.feat1.d": "Spot the difference, assemble pieces, find paths, share numbers, fold paper, and place points with a ruler and compass—100 puzzles across ten chapters.",
      "g.grandma.feat2.t": "A Memory in Every Chapter",
      "g.grandma.feat2.d": "The objects you find in each chapter unlock a scene from young Grandma’s memories. Collect all ten to see the story of that summer.",
      "g.grandma.feat3.t": "It's OK to Get It Wrong",
      "g.grandma.feat3.d": "No time limits and no penalties. If you get stuck, picture hints help you one step at a time.",
      "g.grandma.info.t": "Chapter 1 Free, Zero Ads",
      "g.grandma.info.d": "All 10 puzzles and the first memory scene of Chapter 1 are free. A single one-time purchase unlocks Chapters 2–10, with no ads anywhere.",
      "g.grandma.contact.t": "Support & Privacy",
      "g.grandma.contact.d": "Email <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a> for help. See the <a href=\"privacy/#en\">Grandma’s Story Privacy Policy<\/a> for details.",
      "g.grandma.shot1": "Spot the difference",
      "g.grandma.shot2": "Fit the pieces together",
      "g.grandma.shot3": "Find the spot with ruler and compass",
      "g.grandma.shot4": "A memory in every chapter",
      "g.grandma.faq2.a": "All 10 puzzles and the first memory scene of Chapter 1 are free. A single one-time purchase unlocks Chapters 2–10. Local pricing is shown on Google Play.",
      "g.grandma.faq2.q": "How much can I play for free?",
      "faq.ads-none.a": "No. This game contains zero ads.",
      "faq.ads-none.q": "Are there any ads?",
      "g.grandma.faq4.a": "There are no time limits and no penalties. You can try again as often as you like, and picture hints are there if you get stuck.",
      "g.grandma.faq4.q": "Is there a time limit? What happens if I get it wrong?",
      "g.grandma.faq5.a": "Make sure you are signed into Google Play with the account used to purchase, then tap “Restore Purchase” in the in-game settings. If it remains locked, email your Google Play order number (starts with GPA.) to <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>. Please never send card numbers or payment credentials.",
      "g.grandma.faq5.q": "I purchased the full game, but Chapters 2–10 are still locked.",
      "g.grandma.faq.privacy": "Please read the full <a href=\"privacy/#en\">Grandma’s Story Privacy Policy<\/a>.",
      "series.pieces.name": "Pieces of Those Days Series",
      "series.pieces.note": "Start with any game. Each one tells the story of a different childhood in the same family.",
      "g.moms-album.feat1.t": "10 Chapters, 100 Puzzles",
      "g.moms-album.feat1.d": "Enjoy 80 story puzzles that advance the tale plus 20 optional bonus puzzles to revisit anytime across ten chapters.",
      "g.moms-album.feat2.t": "Look, Place, and Connect",
      "g.moms-album.feat2.d": "Spot the difference, rebuild photos, pour water, slide pieces, fold and mirror shapes, and find places with a ruler and compass.",
      "g.moms-album.feat3.t": "Gentle 3-Step Hints",
      "g.moms-album.feat3.d": "Hints unfold in three gentle steps without erasing placed pieces or solving the puzzle for you—so kids can finish proudly on their own.",
      "g.moms-album.info.t": "One-Time Paid App, Zero Ads",
      "g.moms-album.info.d": "One purchase includes all 10 chapters and 100 puzzles. The game has no ads or in-app purchases.",
      "g.moms-album.contact.t": "Support & Privacy",
      "g.moms-album.contact.d": "Email <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a> for help. See the <a href=\"privacy/#en\">Mom’s Photo Album Privacy Policy<\/a> for details.",
      "g.moms-album.shot1": "Spot the difference",
      "g.moms-album.shot2": "Find the spot with ruler and compass",
      "g.moms-album.shot3": "Slide the photo back together",
      "g.moms-album.shot4": "A memory in every chapter",
      "g.moms-album.faq2.a": "No. A single upfront purchase on Google Play includes all 10 chapters and 100 puzzles, with no in-app purchases or subscriptions. Local pricing is shown on Google Play.",
      "g.moms-album.faq2.q": "Are there any in-app purchases or subscriptions?",
      "faq.offline.a": "Yes. Once installed, the entire game plays 100% offline with no internet connection required.",
      "faq.offline.q": "Can I play without an internet connection?",
      "faq.rebuy.a": "No. Sign in to Google Play with the Google account used to buy the game to reinstall it at no extra cost. If you need help with an order or refund, email your Google Play order number (starts with GPA.) to <a href=\"mailto:support@againwardstudio.com\">support@againwardstudio.com<\/a>. Please never send card numbers or payment credentials.",
      "faq.rebuy.q": "Do I have to buy the game again if I reinstall or switch phones?",
      "g.moms-album.faq.privacy": "Please read the full <a href=\"privacy/#en\">Mom’s Photo Album Privacy Policy<\/a>.",
      "home.desc": "Mobile games from AgainWard Studio, an independent game developer in Seoul: Tong-Tong Alchemy, Popbrew: Cauldron March, Grandma’s Story, Mom’s Photo Album."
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
