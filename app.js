const rawRestaurants = [
  ["1001366687", "백경한우 판교본점", "경기기업성장센터", "육류,고기요리", "창업로 42 경기기업성장센터 지하1층 B117호", ["돌판두루치기", "백경 짝갈비 한판", "숙성 채끝등심"]],
  ["1979021131", "블리스버거 판교2밸리점", "경기기업성장센터", "햄버거", "창업로 42 B116호", ["할라피뇨 치킨버거", "더블 치즈버거", "베이컨 치즈버거"]],
  ["1207195656", "돈우모리", "경기기업성장센터", "돼지고기구이", "창업로 42 판교제2테크노밸리 경기기업성장센터 지하1층 B120호", ["게살새우볶음밥", "삼겹살덮밥", "나시고랭"]],
  ["1806753099", "카페리빈 판교점", "경기기업성장센터", "카페", "창업로 42 1층 122호", ["아메리카노", "아이스크림라떼"]],
  ["1011360490", "에스이커피 기업성장센터점", "경기기업성장센터", "베이커리", "창업로 42 경기기업성장센터", ["단호박 샐러드", "닭가슴살 샐러드", "훈제연어샐러드"]],
  ["1829381273", "이태리부대찌개 제2판교점", "경기기업성장센터", "찌개,전골", "창업로 42", ["부대전골", "한우소곱창부대전골", "부대찌개"]],
  ["2091357421", "비코 판교본점", "경기기업성장센터", "카페", "창업로 42 지1층 B103호", ["바닐라 라떼", "아인슈페너", "말차라떼"]],
  ["1209386812", "마리오븐", "경기기업성장센터", "양식", "창업로 42 경기기업성장센터 B110호", ["피자+치킨 1+1", "공간대관"]],
  ["1661936576", "하루엔소쿠 판교점", "경기기업성장센터", "돈가스", "창업로 42 제2테크노밸리 1층 121호", ["하루카츠", "히레카츠", "카츠동"]],
  ["1339768025", "판교감자탕보쌈", "경기기업성장센터", "감자탕", "창업로 42 지하1층 B114호", ["뼈해장국", "보쌈", "감자탕"]],
  ["1515784952", "백암식당", "경기기업성장센터", "한식", "창업로 42 지하1층 B118호", ["돼지국밥", "순대만국", "돌솥비빔밥"]],
  ["1767304615", "CAFE OUV", "경기기업성장센터", "카페,디저트", "창업로 42 지하1층", ["아메리카노", "카페라떼", "카라멜 카페라떼"]],
  ["1590658468", "돗가비불쭈꾸미", "글로벌비즈센터", "주꾸미요리", "창업로 43 글로벌비즈센터 A동 103호", ["불쭈꾸미덮밥", "블랙타이거 새우튀김", "불쭈꾸미 철판"]],
  ["1910354611", "스탭밀", "글로벌비즈센터", "양식", "창업로 43 1층 B-105, B-106호", ["Staff", "Newbie", "Seasonal side"]],
  ["1159035419", "언버튼 판교", "글로벌비즈센터", "양식", "창업로 43 A동 107호", ["꽈리고추 명란크림파스타", "갈릭 오일 파스타", "스파이시 치킨 라이스"]],
  ["2044013868", "백소정 판교제2테크노밸리점", "글로벌비즈센터", "일식당", "창업로 43 1층", ["냉소바", "돈카츠", "자루소바"]],
  ["1176571061", "메가MGC커피 제2테크노밸리점", "글로벌비즈센터", "카페", "창업로 43 A동 104호", ["메가리카노", "아메리카노"]],
  ["1423456608", "훅트포케 판교제2테크노밸리점", "글로벌비즈센터", "다이어트,샐러드", "창업로 43 1층 A-108호", ["갈릭 쉬림프 포케", "폰즈 연어 포케", "블랙 치킨 샐러드"]],
  ["1988591791", "판교 제일순대국", "글로벌비즈센터", "순대,순댓국", "창업로 43", ["순대국", "순대국정식", "모듬순대"]],
  ["1634180278", "린지커피라운지", "글로벌비즈센터", "카페,디저트", "창업로 43 글로벌비즈센터 A동 102호", ["아메리카노", "아몬드 크림 라떼", "레몬 커피"]],
  ["1719460517", "ESFP", "글로벌비즈센터", "카페", "창업로 43 A동 1층 101호", ["아메리카노", "미숫가루 쉐이크", "코코넛말차라떼"]],
  ["1458710624", "해루", "글로벌비즈센터", "일식당", "창업로 43 1층 B - 101호", ["일식"]],
  ["1734186531", "런치포유", "글로벌비즈센터", "한식", "창업로 43", ["한식"]],
  ["2033638154", "3doorscoffee", "글로벌비즈센터", "카페,디저트", "창업로 43 1층 B-107호", ["아메리카노", "카페라떼", "바닐라라떼"]],
  ["1225058517", "다락솥 판교파미어스몰점", "파미어스몰", "한식", "창업로 18 2층 208호", ["소갈비솥밥", "낙지전복 솥밥", "영양갈비솥밥"]],
  ["1902800068", "더몰트하우스 서핑시티 판교 파미어스몰점", "파미어스몰", "이탈리아음식", "창업로 18 파미어스몰 1층 107-2호", ["해산물 올리브오일 파스타", "쉬림프 비스크 파스타", "머쉬룸 크림 트러플 리조또"]],
  ["1277563781", "북창동순두부 판교파미어스몰점", "파미어스몰", "두부요리", "창업로 18 파미어스몰 P1동 209호", ["북창동순두부", "햄치즈순두부", "해물순두부"]],
  ["1350115887", "동해강릉초당짬뽕순두부 파미어스몰점", "파미어스몰", "한식", "창업로 17 E동 206-2호", ["초당맑은순두부 백반", "초당짬뽕순두부", "초당차돌짬뽕순두부"]],
  ["1277714549", "밀본 파미어스몰점", "파미어스몰", "칼국수,만두", "창업로 17 B동 2층 201-1호", ["칼국수 수육 한상차림", "칼국수 세트", "고기덮밥"]],
  ["1923104140", "더진국 수육국밥 판교파미어스몰점", "파미어스몰", "국밥", "창업로 18 2층 202-2호", ["수육국밥", "불 수육국밥", "순대국밥"]],
  ["1152946557", "삐삣버거 파미어스몰점", "파미어스몰", "햄버거", "창업로 18 파미어스몰 1층", ["피프티피프티", "왕갈비꼬꼬", "클래식"]],
  ["2005713834", "카츄마마 파미어스몰점", "파미어스몰", "양식", "창업로 17 D동 지상2층 207-1호", ["돈무라이스", "짜장돈카츄", "카라돈"]],
  ["1563286456", "1992덮밥&짜글이 판교파미어스몰점", "파미어스몰", "한식", "창업로 17 A동 2층 203-2호", ["얼갈이 겉절이비빔밥", "듬뿍 짜글이", "전라도식 고추장 돼지 덮밥"]],
  ["2095981642", "우동키노야 판교파미어스몰점", "파미어스몰", "우동,소바", "창업로 17 D동 2층 207-2호", ["마제우동", "규동", "카레우동"]],
  ["1581795199", "화화돈 판교파미어스몰점", "파미어스몰", "베트남음식", "창업로 18 2층 202-1호", ["오리지널쌀국수", "하노이 매운 쌀국수", "분짜"]],
  ["1798308494", "투썸플레이스 판교파미어스몰점", "파미어스몰", "카페", "창업로 17 판교아이스퀘어 B동 1층 101호", ["아메리카노", "카페라떼", "바닐라라떼"]],
  ["2060451495", "모모유부 파미어스몰", "파미어스몰", "한식", "창업로 17", ["모모유부", "떡볶이 세트", "뚱유부초밥"]],
  ["1522944024", "피크니크 판교파미어스몰점", "파미어스몰", "카페,디저트", "창업로 18 파미어스몰 c1동 1층 111호", ["에그타르트", "피크니크 수플레", "딸기수플레"]],
  ["1186461278", "컴포즈커피 판교파미어스몰점", "파미어스몰", "카페", "창업로 17", ["아메리카노"]],
  ["1053124489", "담소소사골순대육개장 판교4호(파미어스몰)점", "파미어스몰", "순대,순댓국", "창업로 17 파미어스몰2 2층 207-3호", ["일품순대국", "담소육개장", "떡만두국"]],
  ["1123825678", "델리커리 판교파미어스몰점", "파미어스몰", "카레", "창업로 18 판교파미어스몰 P1동 2층 210-1호", ["함박스테이크 버몬트카레", "마크니카레", "브라운카레"]],
  ["1069030101", "101번지남산돈까스 판교파미어스몰점", "파미어스몰", "돈가스", "창업로 17 씨동 지하1층 비109-2호", ["남산왕돈까스", "매운돈까스", "치즈돈까스"]],
  ["1375254271", "야미카츠 파미어스몰 판교점", "파미어스몰", "돈가스", "대왕판교로 815 파미어스몰 기업지원허브상가동 106호", ["쭈꾸미카츠나베", "카츠모둠세트", "야미 수제 함박"]],
  ["1954677922", "아비꼬 판교파미어스몰점", "파미어스몰", "카레", "창업로 17 B동 2층 201-3호", ["100시간카레", "버섯카레", "야채카레"]],
  ["1744800640", "시나본 판교 파미어스몰점", "파미어스몰", "카페", "창업로 17 PAME2 지하1층", ["클래식 시나본", "초코 미니본", "카라멜피칸 미니본"]],
  ["1169338232", "뚜레쥬르 판교파미어스몰점", "파미어스몰", "베이커리", "창업로 17 B동 103-2호", ["베이커리"]],
  ["1944387547", "오한수우육면가 판교파미어스몰점", "파미어스몰", "중식당", "창업로 17 판교아이스퀘어 A동 203-1호", ["홍콩 우육탕면", "매운 양곱창탕면", "홍콩완탕면"]],
  ["1814650843", "그라츠커피랩 판교파미어스몰점", "파미어스몰", "카페,디저트", "창업로 18 판교 아이스퀘어 1층 119호", ["너티드롭", "딸기드롭", "말차드롭"]],
  ["2076485351", "메가MGC커피 판교파미어스몰점", "파미어스몰", "카페", "창업로 18 2층 204-1호", ["아메리카노", "메가리카노"]],
  ["1173147543", "버터풀앤크리멀러스 판교 파미어스몰점", "파미어스몰", "베이커리", "창업로 18 1층 107-1호", ["커스터드 크러핀", "바스크 치즈 케이크", "버터풀슈패너라떼"]],
  ["2000157006", "시먼당 파미어스몰", "파미어스몰", "중식당", "창업로 18", ["곱창국수", "족발덮밥", "동파육 덮밥"]],
  ["2029108350", "천애부프리미엄 판교파미어스몰점", "파미어스몰", "일식당", "창업로 18 2층 207호", ["카이센동", "스키야키나베", "김치돈까스나베"]],
  ["1174303636", "이디야커피 판교파미어스몰점", "파미어스몰", "카페", "창업로 17 판교 파미어스몰 C2블록 B1층 B103-2호", ["아메리카노", "카페 아메리카노"]],
  ["1528163517", "히노아지 판교파미어스몰점", "파미어스몰", "일본식라면", "창업로 17 B동 201-2호", ["탄탄멘", "돈코츠라멘", "카라미소라멘"]],
  ["1382060475", "피키샐리 판교파미어스몰점", "파미어스몰", "다이어트,샐러드", "창업로 17 판교아이스퀘어 A동 B104-3호", ["UFO박스"]],
  ["1095798937", "마성떡볶이&토리만쥬 판교파미어스몰점", "파미어스몰", "분식", "창업로 18 지하1층", ["마성떡볶이", "싱글토리", "부산어묵"]],
  ["1593655317", "바리 슈퍼푸드 파미어스몰점", "파미어스몰", "다이어트,샐러드", "창업로 18 1층 118호", ["샐러드"]],
  ["1977649742", "샐러딧 판교파미어스점", "파미어스몰", "다이어트,샐러드", "창업로 17 이스퀘어 B동 103-1호", ["닭다리살 샐러드", "연어스테이크 샐러드", "불고기 포케"]],
  ["1645256912", "빤닭빤닭 판교점", "파미어스몰", "닭갈비", "창업로 18 판교제2테크노밸리 C1동 1층 117호", ["치즈닭갈비", "불치닭", "빤닭빤닭 닭갈비"]],
  ["1149087170", "힘난다버거 판교TC점", "파미어스몰", "햄버거", "대왕판교로 815 판교창조경제밸리 107호", ["힘난다치즈버거", "난다버거", "머쉬룸치즈버거"]],
  ["1413729208", "파파존스 판교2테크노밸리점", "파미어스몰2", "피자", "창업로 17 B102호", ["수퍼 파파스", "존스 페이버릿", "스파이시 치킨랜치"]],
  ["1258718518", "청록미나리식당 판교점", "파미어스몰2", "한식", "창업로 17 파미어스몰 110-2호", ["미나리샤브샤브", "산더미오리차돌", "미나리냉수육"]],
  ["2089633189", "엄니도시락한식뷔페 판교아이스퀘어점", "파미어스몰2", "한식뷔페", "창업로 17 F동 지하1층 B104호~B107호", ["한식뷔페", "도시락"]],
  ["1768131486", "화란", "파미어스몰2", "중식당", "창업로 17 파미어스몰2 C동 208호", ["산동쇼기", "마라 조개 볶음면", "대만식향라새우"]],
  ["1545924029", "오투닭갈비&부대찌개 판교아이스퀘어점", "파미어스몰2", "닭갈비", "창업로 17 F동 201호", ["오투닭갈비", "치즈닭갈비", "부대찌개"]],
  ["2010975834", "이자와 판교아이스퀘어점", "파미어스몰2", "일식당", "창업로 17 F동 212호", ["규카츠", "규카츠+카레", "카라이라멘"]],
  ["1298269856", "해담가", "파미어스몰2", "한식", "창업로 17 A동 107호", ["한식"]],
  ["1752912666", "퍼틴 판교점", "파미어스몰2", "베트남음식", "창업로 17", ["직화쌀국수", "매운쌀국수", "곱창매운쌀국수"]],
  ["1059520188", "보태닉마켓&종로북앤베이커리 판교점", "파미어스몰2", "베이커리", "창업로 17 B동 B1층 서점호", ["베지 보울", "수퍼그레인 보울", "쉬림프 보울"]],
  ["2061018689", "파파보틀", "파미어스몰2", "양식", "창업로 17 판교아이스퀘어 F동 지하1층 B101호", ["치즈플레터", "와인", "폭립"]],
  ["1854673223", "JVL부대찌개 판교아이스퀘어점", "파미어스몰2", "찌개,전골", "창업로 17 E동 2층 206-3호", ["JVL부대찌개", "버섯부대전골", "우삼겹철판구이"]],
  ["1886221064", "홍짜장 판교파미어스점", "파미어스몰2", "중식당", "창업로 17 F동 2층 202호", ["홍짜장", "철판해물짜장", "철판해물홍짜장"]],
  ["1031096941", "감성커피 판교아이스퀘어점", "파미어스몰2", "카페,디저트", "창업로 17 제에프동 지상1층 105호", ["감성라떼", "그린티초코라떼", "다크초코칩 프라페"]],
  ["1984923292", "오지버거 판교1호점", "파미어스몰2", "햄버거", "창업로 17 B동 1층 102-1호", ["치즈듬뿍통살버거", "치즈듬뿍드릴드버거", "타코통살버거"]],
  ["1748265222", "올라쎄봉", "파미어스몰2", "카페,디저트", "창업로 17 C2동 2층 202-2호", ["아메리카노"]],
  ["1934715151", "마당이구공 판교제2테크노벨리", "파미어스몰2", "카페,디저트", "창업로 17 F동 3층 303-1호", ["마당 오픈 샌드위치", "마당 프렌치토스트", "떡크로플"]],
  ["1205012011", "바디쉐프 판교점", "파미어스몰2", "다이어트,샐러드", "창업로 17 B동 3층 301-3호", ["현미연어김밥", "현미닭가슴살김밥", "명란아보카도김밥"]],
  ["1426238666", "정미소", "파미어스몰2", "한식", "창업로 17 B동 1층 104호", ["김치밥", "김치말이국수", "떡갈비"]],
  ["1814044213", "본도시락 판교파미어스점", "파미어스몰2", "도시락,컵밥", "창업로 17 지하1층 B105-2", ["본격도시락", "스팸두부조림"]],
  ["1367593874", "원유로 스페셜티 판교 제2테크노밸리점", "파미어스몰2", "테이크아웃커피", "창업로 17 C2동 지1층 B104-2호", ["아메리카노", "스페셜티 라떼", "아인슈페너"]],
  ["1199828611", "밥스토랑 골프존파크 시흥 판교파미어스", "파미어스몰2", "한식", "창업로 17 2층", ["한식"]],
];

const categoryOrder = ["한식", "일식", "중식", "분식", "양식", "베트남", "태국", "카페", "샐러드", "버거"];

const categoryMap = [
  ["카페", ["카페", "베이커리", "디저트"]],
  ["샐러드", ["샐러드", "다이어트", "포케"]],
  ["버거", ["햄버거", "버거"]],
  ["일식", ["일식", "일본", "돈가스", "카레", "우동", "소바", "라면", "카이센", "스키야키"]],
  ["중식", ["중식", "우육", "중국", "곱창국수", "동파육"]],
  ["분식", ["분식", "떡볶이", "유부", "만두"]],
  ["베트남", ["베트남", "쌀국수"]],
  ["양식", ["양식", "이탈리아", "파스타", "피자"]],
  ["한식", ["한식", "고기", "찌개", "전골", "감자탕", "순대", "국밥", "주꾸미", "두부", "칼국수", "닭갈비", "도시락", "컵밥", "뷔페"]],
];

const lunchProfiles = {
  "1001366687": {
    category: "돌판두루치기",
    cuisine: "한식",
    tags: ["매콤한", "든든한", "빠르게"],
    menus: ["돌판두루치기"],
    note: "점심에는 한우보다 돌판두루치기 중심으로 쓰는 후보입니다.",
  },
  "1207195656": {
    category: "쌀국수/볶음밥",
    cuisine: "베트남",
    tags: ["국물", "가볍게", "빠르게", "든든한"],
    menus: ["쌀국수", "나시고랭", "게살새우볶음밥", "삼겹살덮밥"],
    note: "점심에는 고기구이보다 쌀국수, 나시고랭, 볶음밥류 중심으로 쓰는 후보입니다.",
  },
};

function inferLunchProfile(id, name, category, menus) {
  if (lunchProfiles[id]) {
    return lunchProfiles[id];
  }

  const text = `${name} ${category} ${menus.join(" ")}`;

  if (/쌀국수|분짜|베트남|나시고랭/.test(text)) {
    return { category: "쌀국수/베트남", cuisine: "베트남", tags: ["국물", "가볍게", "빠르게"] };
  }

  if (/부대|찌개|전골|순두부|국밥|순대|감자탕|해장국|탕면|라면|우동|칼국수|소바/.test(text)) {
    const spicy = /매운|얼큰|짬뽕|마라|불|부대|육개장/.test(text);
    const japaneseNoodle = /우동|소바|라면|탄탄멘|돈코츠|마제/.test(text);
    return {
      category: japaneseNoodle ? "일식 면요리" : "국물/찌개",
      cuisine: japaneseNoodle ? "일식" : "한식",
      tags: spicy ? ["국물", "매콤한", "든든한"] : ["국물", "든든한", "빠르게"],
    };
  }

  if (/돈가스|돈까스|카츠|규카츠|카레/.test(text)) {
    return { category: "돈가스/카레", cuisine: "일식", tags: ["든든한", "빠르게"] };
  }

  if (/짜장|짬뽕|중식|우육|동파육|마라|창펀|중국|홍짜장/.test(text)) {
    return { category: "중식", cuisine: "중식", tags: ["든든한", "빠르게", "매콤한"] };
  }

  if (/떡볶이|분식|어묵|유부|만두|도시락|컵밥|김밥/.test(text)) {
    return { category: "분식/간편식", cuisine: "분식", tags: ["빠르게", "가볍게"] };
  }

  if (/샐러드|포케|보울|다이어트|닭가슴살|현미/.test(text)) {
    return { category: "샐러드/포케", cuisine: "샐러드", tags: ["가볍게", "빠르게"] };
  }

  if (/버거|햄버거/.test(text)) {
    return { category: "버거", cuisine: "버거", tags: ["빠르게", "든든한"] };
  }

  if (/피자|파스타|리조또|양식|치킨|플래터|스테이크|폭립/.test(text)) {
    return { category: "양식", cuisine: "양식", tags: ["든든한", "여럿이"] };
  }

  if (/카페|커피|라떼|아메리카노|디저트|베이커리|크로플|타르트|시나본|케이크/.test(text)) {
    return { category: "카페/베이커리", cuisine: "카페", tags: ["가볍게", "빠르게"] };
  }

  if (/샤브|솥밥|덮밥|비빔밥|한식|뷔페|제육|두루치기|닭갈비|오리|수육|떡갈비/.test(text)) {
    const spicy = /매운|매콤|불|제육|두루치기|닭갈비|짜글이/.test(text);
    return {
      category: "한식",
      cuisine: "한식",
      tags: spicy ? ["매콤한", "든든한"] : ["든든한", "빠르게"],
    };
  }

  return null;
}

function normalizeCuisine(category, menus) {
  const text = `${category} ${menus.join(" ")}`;
  const matched = categoryMap.find(([, keywords]) => keywords.some((keyword) => text.includes(keyword)));
  return matched?.[0] ?? "기타";
}

function parseFloor(address) {
  const basement = address.match(/지하\s?(\d)층|지(\d)층|B(\d+)/i);
  const floor = address.match(/(\d)층|(\d)F/i);

  if (basement) {
    return `B${basement[1] ?? basement[2] ?? basement[3]}`;
  }

  if (floor) {
    return `${floor[1] ?? floor[2]}F`;
  }

  return "건물권";
}

function buildTags(raw, cuisine) {
  const text = `${raw.category} ${raw.menus.join(" ")}`;
  const tags = new Set();

  if (/찌개|전골|국밥|순대|순두부|우동|라면|쌀국수|탕면|감자탕|국수|칼국수/.test(text)) {
    tags.add("국물");
  }

  if (/매운|매콤|짬뽕|불|떡볶이|닭갈비|쭈꾸미|카레/.test(text)) {
    tags.add("매콤한");
  }

  if (/카페|커피|디저트|샐러드|포케|베이커리/.test(text)) {
    tags.add("가볍게");
  }

  if (/한우|고기|버거|돈가스|덮밥|솥밥|보쌈|피자|파스타|카츠|국밥/.test(text)) {
    tags.add("든든한");
  }

  if (/전골|보쌈|피자|치킨|플래터|고기/.test(text)) {
    tags.add("여럿이");
  }

  if (!tags.size) {
    tags.add(cuisine === "카페" || cuisine === "샐러드" ? "가볍게" : "든든한");
  }

  return [...tags];
}

const restaurants = rawRestaurants.map(([id, name, building, category, address, menus]) => {
  const profile = inferLunchProfile(id, name, category, menus);
  const effectiveCategory = profile?.category ?? category;
  const effectiveMenus = profile?.menus ?? menus;
  const cuisine = profile?.cuisine ?? normalizeCuisine(effectiveCategory, effectiveMenus);
  const tags = profile?.tags ?? buildTags({ category: effectiveCategory, menus: effectiveMenus }, cuisine);
  const menuText = effectiveMenus.length
    ? `점심 기준 메뉴: ${effectiveMenus.join(", ")}.`
    : "대표 메뉴 정보는 추가 확인이 필요합니다.";

  return {
    id,
    name,
    building,
    floor: parseFloor(address),
    category: effectiveCategory,
    originalCategory: category,
    cuisine,
    tags,
    menus: effectiveMenus,
    address,
    note: `${profile?.note ? `${profile.note} ` : ""}${menuText}`,
    sourceLabel: "네이버 플레이스",
    confidence: "verified",
    naverMapUrl: `https://map.naver.com/p/entry/place/${id}`,
  };
});

const categoryPickName = document.querySelector("#categoryPickName");
const categoryPickText = document.querySelector("#categoryPickText");
const menuName = document.querySelector("#menuName");
const menuReason = document.querySelector("#menuReason");
const menuGrid = document.querySelector("#menuGrid");
const excludeList = document.querySelector("#excludeList");
const excludedCount = document.querySelector("#excludedCount");
const resetButton = document.querySelector("#resetButton");
const buildingFilter = document.querySelector("#buildingFilter");
const categoryFilter = document.querySelector("#categoryFilter");
const resultCount = document.querySelector("#resultCount");
const categoryTabs = document.querySelector("#categoryTabs");
const pickCategoryButton = document.querySelector("#pickCategoryButton");
const pickRestaurantButton = document.querySelector("#pickRestaurantButton");

let previousPick = "";
let selectedListCategory = "";

function getNaverMapUrl(restaurant) {
  return restaurant.naverMapUrl;
}

function getSelectedValues(name) {
  return [...document.querySelectorAll(`[name="${name}"]:checked`)].map((input) => input.value);
}

function getCategories() {
  const categories = [...new Set(restaurants.map((restaurant) => restaurant.cuisine))];

  return categories.sort((a, b) => {
    const indexA = categoryOrder.indexOf(a);
    const indexB = categoryOrder.indexOf(b);

    if (indexA === -1 && indexB === -1) {
      return a.localeCompare(b, "ko");
    }

    if (indexA === -1) {
      return 1;
    }

    if (indexB === -1) {
      return -1;
    }

    return indexA - indexB;
  });
}

function scoreRestaurant(restaurant, mood, preferences, preferredBuilding) {
  let score = 0;

  if (preferredBuilding && restaurant.building === preferredBuilding) {
    score += 4;
  }

  if (restaurant.tags.includes(mood)) {
    score += 3;
  }

  preferences.forEach((preference) => {
    if (restaurant.tags.includes(preference)) {
      score += 2;
    }
  });

  if (restaurant.menus.length) {
    score += 1;
  }

  if (restaurant.name !== previousPick) {
    score += 1;
  }

  return score;
}

function getSelectedFilters() {
  return {
    building: buildingFilter.value,
    category: categoryFilter.value,
    excludedCategories: getSelectedValues("excludedCategory"),
  };
}

function getFilteredRestaurants({ includeExcluded = false } = {}) {
  const filters = getSelectedFilters();

  return restaurants.filter((restaurant) => {
    const matchesBuilding = !filters.building || restaurant.building === filters.building;
    const matchesCategory = !filters.category || restaurant.cuisine === filters.category;
    const matchesExcluded = includeExcluded || !filters.excludedCategories.includes(restaurant.cuisine);

    return matchesBuilding && matchesCategory && matchesExcluded;
  });
}

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function pickCategory() {
  const categories = getCategories();
  const picked = pickRandom(categories);
  const count = restaurants.filter((restaurant) => restaurant.cuisine === picked).length;

  categoryPickName.textContent = picked;
  categoryPickText.textContent = `${picked} 후보는 ${count}개 있습니다. 식당 뽑기 필터에는 자동 반영하지 않습니다.`;
}

function pickRestaurant() {
  const mood = getSelectedValues("mood")[0];
  const preferences = getSelectedValues("preference");
  const { building: preferredBuilding } = getSelectedFilters();
  const filtered = getFilteredRestaurants();

  const candidates = (filtered.length ? filtered : restaurants)
    .map((restaurant) => ({
      ...restaurant,
      score: scoreRestaurant(restaurant, mood, preferences, preferredBuilding),
    }))
    .sort((a, b) => b.score - a.score);

  const bestScore = candidates[0]?.score ?? 0;
  const topCandidates = candidates.filter((restaurant) => restaurant.score === bestScore);
  const picked = topCandidates[Math.floor(Math.random() * topCandidates.length)] ?? restaurants[0];

  previousPick = picked.name;
  menuName.textContent = picked.name;
  menuReason.textContent = `${picked.note} ${picked.building} ${picked.floor} 기준 후보이고, 오늘 조건(${[mood, ...preferences].join(", ")})과 잘 맞습니다.`;
}

function renderRestaurants() {
  const filteredRestaurants = restaurants.filter((restaurant) => {
    return !selectedListCategory || restaurant.cuisine === selectedListCategory;
  });

  resultCount.textContent = `${filteredRestaurants.length}개 후보`;
  menuGrid.innerHTML = filteredRestaurants
    .map(
      (restaurant) => `
        <a class="menu-card" href="${getNaverMapUrl(restaurant)}" aria-label="${restaurant.name} 네이버 지도에서 보기">
          <div class="menu-card__meta">
            <span>${restaurant.building}</span>
            <span>${restaurant.floor}</span>
          </div>
          <h3 class="menu-card__name">${restaurant.name}</h3>
          <p class="menu-card__category">${restaurant.category} · ${restaurant.cuisine}</p>
          <ul class="menu-card__tags">
            ${restaurant.tags.map((tag) => `<li>${tag}</li>`).join("")}
          </ul>
          <p class="menu-card__note">${restaurant.note}</p>
          <p class="menu-card__source">${restaurant.sourceLabel} · 장소 상세 열기</p>
        </a>
      `,
    )
    .join("");
}

function renderFilterOptions() {
  const buildings = [...new Set(restaurants.map((restaurant) => restaurant.building))];
  buildingFilter.innerHTML = '<option value="">전체</option>';
  buildingFilter.innerHTML += buildings
    .map((building) => `<option value="${building}">${building}</option>`)
    .join("");

  const categories = getCategories();
  categoryFilter.innerHTML = '<option value="">전체</option>';
  categoryFilter.innerHTML += categories
    .map((category) => `<option value="${category}">${category}</option>`)
    .join("");
}

function renderExcludeOptions() {
  excludeList.innerHTML = getCategories()
    .map(
      (category) => `
        <label>
          <input type="checkbox" name="excludedCategory" value="${category}" />
          <span>${category}</span>
        </label>
      `,
    )
    .join("");
}

function renderCategoryTabs() {
  const categories = getCategories();

  if (!selectedListCategory) {
    selectedListCategory = categories[0] ?? "";
  }

  categoryTabs.innerHTML = categories
    .map(
      (category) => {
        const count = restaurants.filter((restaurant) => restaurant.cuisine === category).length;
        const selected = category === selectedListCategory;

        return `
          <button
            class="category-tab${selected ? " is-selected" : ""}"
            type="button"
            role="tab"
            aria-selected="${selected}"
            data-category="${category}"
          >
            <span>${category}</span>
            <strong>${count}</strong>
          </button>
        `;
      },
    )
    .join("");
}

function updateExcludedCount() {
  const count = getSelectedValues("excludedCategory").length;
  excludedCount.textContent = `${count}개 선택`;
}

resetButton.addEventListener("click", () => {
  buildingFilter.value = "";
  categoryFilter.value = "";
  document.querySelector('[name="mood"][value="든든한"]').checked = true;
  document.querySelectorAll('[name="preference"]').forEach((input) => {
    input.checked = input.value === "든든한";
  });
  document.querySelectorAll('[name="excludedCategory"]').forEach((input) => {
    input.checked = false;
  });
  previousPick = "";
  selectedListCategory = getCategories()[0] ?? "";
  categoryPickName.textContent = "카테고리 대기 중";
  categoryPickText.textContent = "보조 기능입니다. 식당 추천 필터에는 자동 반영하지 않습니다.";
  menuName.textContent = "식당 대기 중";
  menuReason.textContent = "필터를 설정한 뒤 식당을 뽑아보세요. 필터를 비워두면 전체 후보에서 뽑습니다.";
  updateExcludedCount();
  renderCategoryTabs();
  renderRestaurants();
});

pickCategoryButton.addEventListener("click", pickCategory);
pickRestaurantButton.addEventListener("click", pickRestaurant);

categoryFilter.addEventListener("change", () => {
  if (categoryFilter.value) {
    selectedListCategory = categoryFilter.value;
    renderCategoryTabs();
    renderRestaurants();
  }
});

categoryTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");

  if (!button) {
    return;
  }

  selectedListCategory = button.dataset.category;
  categoryFilter.value = selectedListCategory;
  renderCategoryTabs();
  renderRestaurants();
});

excludeList.addEventListener("change", updateExcludedCount);

renderFilterOptions();
renderExcludeOptions();
renderCategoryTabs();
updateExcludedCount();
renderRestaurants();
