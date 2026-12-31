/* 자동 생성 파일 — scripts/fetch_genrank.py 와 build_site.py 로 만듭니다. 직접 고치지 마세요. */
window.HANJAN_DATA = {
 "meta": {
  "title": "한 잔의 당",
  "edition": "2026-53",
  "editionDate": "2026-12-27",
  "weekStart": "2026-12-27",
  "methodology": "7.3",
  "apiVersion": "v2",
  "fetchedAt": "2026-12-31T09:42:58+00:00",
  "panelText": "GPT-6 Luna 25% · Naver AI Briefing 23% · Claude Haiku 5.5 19% · Gemini 3.5 Flash-Lite 16% · Google AI Overviews 9% · Naver AI Tab 8%",
  "panel": [
   {
    "name": "GPT-6 Luna",
    "model_id": "openai/gpt-6-luna",
    "weight": 0.25,
    "weight_pct": 25.0
   },
   {
    "name": "Naver AI Briefing",
    "model_id": "serpapi/naver-ai-overview",
    "weight": 0.23,
    "weight_pct": 23.0
   },
   {
    "name": "Claude Haiku 5.5",
    "model_id": "anthropic/claude-haiku-5.5",
    "weight": 0.19,
    "weight_pct": 19.0
   },
   {
    "name": "Gemini 3.5 Flash-Lite",
    "model_id": "google/gemini-3.5-flash-lite",
    "weight": 0.16,
    "weight_pct": 16.0
   },
   {
    "name": "Google AI Overviews",
    "model_id": "serpapi/google-ai-overview",
    "weight": 0.09,
    "weight_pct": 9.0
   },
   {
    "name": "Naver AI Tab",
    "model_id": "serpapi/naver-ai-mode",
    "weight": 0.08,
    "weight_pct": 8.0
   }
  ],
  "sugarCubeGrams": 3.0,
  "footerLine1": "출처: GenRank.com · 에디션 2026-53 (2026-12-27) · 식품영양성분 데이터베이스 / K-FCDB (2026-12-23)",
  "footerLine2": "개인 참고·기록용이며 의학적 진단·처방·건강 효능을 대체하지 않습니다. AI 추천은 품질 순위가 아니며 주마다 달라집니다.",
  "pages": {
   "tea_category": "https://www.genrank.com/ko-kr/c/products-food-tea",
   "kombucha_question": "https://www.genrank.com/ko-kr/q/food-tea-best-kombucha",
   "fruit_tea_question": "https://www.genrank.com/ko-kr/q/food-tea-best-fruit-tea",
   "softdrinks_category": "https://www.genrank.com/ko-kr/c/products-food-softdrinks",
   "energy_drinks_category": "https://www.genrank.com/ko-kr/c/products-food-energy-drinks"
  },
  "categoriesMeta": {
   "products-food-tea": {
    "name": "차(티)",
    "questions": 8,
    "brands": 270,
    "pageUrl": "https://www.genrank.com/ko-kr/c/products-food-tea"
   },
   "products-food-softdrinks": {
    "name": "탄산음료 및 주스",
    "questions": 8,
    "brands": 435,
    "pageUrl": "https://www.genrank.com/ko-kr/c/products-food-softdrinks"
   },
   "products-food-energy-drinks": {
    "name": "에너지 및 스포츠 음료",
    "questions": 8,
    "brands": 321,
    "pageUrl": "https://www.genrank.com/ko-kr/c/products-food-energy-drinks"
   }
  },
  "genrankNote": "언급 수는 GenRank API cells_4w(4주 합계, 24개 답변)로 대조했고, 질문별 점수·신뢰구간은 공개 질문 페이지 표기값입니다."
 },
 "categories": [
  {
   "id": "all",
   "label": "GenRank",
   "short": "GenRank"
  },
  {
   "id": "kombucha",
   "label": "콤부차",
   "short": "콤부차"
  },
  {
   "id": "zero-soda",
   "label": "제로·탄산",
   "short": "제로·탄산"
  },
  {
   "id": "energy-ion-yuja",
   "label": "에너지·이온·유자차",
   "short": "에너지·이온·유자차"
  }
 ],
 "catPriority": {
  "kombucha": 0,
  "zero-soda": 1,
  "energy-ion-yuja": 2
 },
 "products": [
  {
   "id": "teazen-kombucha-lemon",
   "index": 0,
   "brand": "티젠",
   "name": "티젠 콤부차 레몬",
   "shortName": "콤부차 레몬",
   "sentenceName": "티젠 콤부차 레몬",
   "cat": "kombucha",
   "group": "kombucha_ai_top",
   "form": "stick",
   "servingDesc": "1스틱(5g)",
   "servingSizeG": 5,
   "servingVolumeMl": null,
   "mixNote": "물 300mL에 1스틱 (화해 제품 안내)",
   "sugar": 0.0,
   "kcal": 15,
   "carb": 4,
   "sodium": 160,
   "caffeine": 2.6,
   "caffeineDisplay": "약 2.6mg/스틱 (제조사 안내)",
   "caffeineNote": "제조사 안내 '1스틱당 약 0~3mg'(2차 인용). 제품 표시사항에는 '카페인 有'만 표기(다나와).",
   "cafShort": "2.6 mg",
   "altSweeteners": [
    "에리스리톨",
    "수크랄로스"
   ],
   "altText": "에리스리톨·수크랄로스",
   "otherSweetenersNote": "프락토올리고당 5%",
   "notes": "당류 0g은 설탕 대신 에리스리톨·수크랄로스 사용.",
   "flavorReason": "AI 답변에서 가장 많이 불린 브랜드(6개 AI 중 5곳 이상 언급)의 대표 맛. 'BEST FLAVOR 레몬'으로 판매.",
   "per1": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 15,
    "caffeine": 2.6,
    "basis": "1스틱(5g)"
   },
   "per500": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 15,
    "caffeine": 2.6,
    "basis": "1스틱을 500mL 물에 탄 경우(=1스틱과 동일)"
   },
   "genrank": {
    "kind": "question",
    "rank": 1,
    "score": 64.3,
    "ci": "±22.3",
    "mentions": "16/24",
    "scoreSource": "public_question_page",
    "mentionsMatchApi": true,
    "shortLabel": "콤부차 질문",
    "shortBadge": "GenRank · 콤부차 질문 1위",
    "scoreText": "64.3점",
    "question": {
     "slug": "food-tea-best-kombucha",
     "text": "맛있는 콤부차 브랜드 추천해 줘",
     "pageUrl": "https://www.genrank.com/ko-kr/q/food-tea-best-kombucha"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/%ED%8B%B0%EC%A0%A0",
    "entitySlug": "티젠",
    "entityId": "1d4c7e9f-daa2-4d86-a17a-91c4be3483dc",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "화해 제품정보(영양정보·섭취방법)",
     "url": "https://www.hwahae.co.kr/products/%ED%8B%B0%EC%A0%A0-%EC%BD%A4%EB%B6%80%EC%B0%A8-%EB%A0%88%EB%AA%AC/2055876"
    },
    {
     "label": "코스트코 코리아 제품 표시사항(영양성분·원재료)",
     "url": "https://www.costco.co.kr/Foods/CoffeeTeaDrink/TeaLiquid-Tea/Teazen-Lemon-Kombucha-5g-x-30ct-x-2/p/687043"
    },
    {
     "label": "다나와 제품정보(카페인 有)",
     "url": "https://prod.danawa.com/info/?pcode=122670105"
    },
    {
     "label": "Seoul Rituals (제조사 안내 카페인 약 2.6mg 인용)",
     "url": "https://seoulrituals.com/ko/products/teazen-kombucha-lemon-10-sticks"
    },
    {
     "label": "티젠 공식몰",
     "url": "https://teazenmall.com/product/%ED%8B%B0%EC%A0%A0-%EC%BD%A4%EB%B6%80%EC%B0%A8-%EB%A0%88%EB%AA%AC-50%EC%8A%A4%ED%8B%B1/1883/category/405/display/1/"
    }
   ]
  },
  {
   "id": "imalive-organic-kombucha-original",
   "index": 1,
   "brand": "아임얼라이브",
   "name": "아임얼라이브 유기농 콤부차 오리지널 (315mL)",
   "shortName": "유기농 콤부차 오리지널 (315mL)",
   "sentenceName": "아임얼라이브 유기농 콤부차 오리지널",
   "cat": "kombucha",
   "group": "kombucha_ai_top",
   "form": "rtd_bottle",
   "servingDesc": "1병(315mL)",
   "servingSizeG": null,
   "servingVolumeMl": 315,
   "mixNote": null,
   "sugar": 17.0,
   "kcal": 84,
   "carb": 21,
   "sodium": 0,
   "caffeine": null,
   "caffeineDisplay": "미표기",
   "caffeineNote": "공표 수치 미확인. 2차 자료가 7.3mg/병(2021 블로그)과 15mg/100mL(지니어트)로 서로 달라 확인 불가 → 미표기로 표시합니다.",
   "cafShort": "미표기",
   "altSweeteners": [],
   "altText": "없음(유기농 사탕수수원당 7.5%)",
   "otherSweetenersNote": "대체당 없음 — 유기농 사탕수수원당 7.5% 사용(오아시스 원재료 표기)",
   "notes": "라벨·판매처 표기(315mL 84kcal, 당류 17g) 기준. 식약처 DB는 100mL당 20kcal·당류 5g으로 달라 병 표기와 차이 있음(둘 다 기록). 100mL당 27kcal·당류 5.4g.",
   "flavorReason": "ChatGPT 답변에 '아임얼라이브 오리지널'로 명시. 브랜드 대표 맛.",
   "per1": {
    "sugar": 17.0,
    "cubes": 5.67,
    "kcal": 84,
    "caffeine": null,
    "basis": "1병(315mL)"
   },
   "per500": {
    "sugar": 26.98,
    "cubes": 8.99,
    "kcal": 133.33,
    "caffeine": null,
    "basis": "같은 농도로 500mL를 마셨을 때(1회 제공량 315mL × 1.587)"
   },
   "genrank": {
    "kind": "question",
    "rank": 2,
    "score": 24.7,
    "ci": "±14.4",
    "mentions": "7/24",
    "scoreSource": "public_question_page",
    "mentionsMatchApi": true,
    "shortLabel": "콤부차 질문",
    "shortBadge": "GenRank · 콤부차 질문 2위",
    "scoreText": "24.7점",
    "question": {
     "slug": "food-tea-best-kombucha",
     "text": "맛있는 콤부차 브랜드 추천해 줘",
     "pageUrl": "https://www.genrank.com/ko-kr/q/food-tea-best-kombucha"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/%EC%95%84%EC%9E%84%EC%96%BC%EB%9D%BC%EC%9D%B4%EB%B8%8C",
    "entitySlug": "아임얼라이브",
    "entityId": "ca69ba32-f890-49da-99d9-5cb913e0c430",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "다이어트카메라(두잉랩) 영양 DB — 1병 315mL 84kcal·당류 17g",
     "url": "https://dietcamera.doinglab.com/food/food-208808/"
    },
    {
     "label": "오아시스마켓 상품정보(315mL·84kcal·원재료)",
     "url": "https://www.oasis.co.kr/product/detail/111435"
    },
    {
     "label": "성분콕 — 식약처 식품영양성분DB(100mL 20kcal·당류 5g)",
     "url": "https://seongbunkok.com/p/8809619080050"
    },
    {
     "label": "마켓컬리 상품정보(315mL·카페인 함유 문구)",
     "url": "https://www.kurly.com/goods/5027520"
    }
   ]
  },
  {
   "id": "osulloc-kombucha-lychee-peach",
   "index": 2,
   "brand": "오설록",
   "name": "오설록 콤부차 리치피치 (5g)",
   "shortName": "콤부차 리치피치 (5g)",
   "sentenceName": "오설록 콤부차 리치피치",
   "cat": "kombucha",
   "group": "kombucha_ai_top",
   "form": "stick",
   "servingDesc": "1포(5g)",
   "servingSizeG": 5,
   "servingVolumeMl": null,
   "mixNote": "찬물 300~500mL에 1포",
   "sugar": 0.0,
   "kcal": 15,
   "carb": 4,
   "sodium": 210,
   "caffeine": null,
   "caffeineDisplay": "미표기",
   "caffeineNote": "제품 표시사항에 카페인 함량 없음. 원재료에 녹차추출물·사양벌꿀 발효액 함유(카페인 프리 아님). 공표 mg 수치 확인 불가 → 미표기로 표시합니다.",
   "cafShort": "미표기",
   "altSweeteners": [
    "에리스리톨",
    "효소처리스테비아"
   ],
   "altText": "에리스리톨·효소처리스테비아",
   "otherSweetenersNote": "에리스리톨 15% 함유(과량 섭취 시 설사 주의 문구). 콤부차발효액에 사양벌꿀(국산).",
   "notes": "차(티) 카테고리 종합 1위(206.8).",
   "flavorReason": "Claude 답변에 '오설록 콤부차 리치피치'로 명시. 차(티) 카테고리 1위 브랜드.",
   "per1": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 15,
    "caffeine": null,
    "basis": "1포(5g)"
   },
   "per500": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 15,
    "caffeine": null,
    "basis": "1스틱을 500mL 물에 탄 경우(=1스틱과 동일)"
   },
   "genrank": {
    "kind": "question",
    "rank": 3,
    "score": 17.8,
    "ci": "±11.7",
    "mentions": "6/24",
    "scoreSource": "public_question_page",
    "mentionsMatchApi": true,
    "shortLabel": "콤부차 질문",
    "shortBadge": "GenRank · 콤부차 질문 3위",
    "scoreText": "17.8점",
    "question": {
     "slug": "food-tea-best-kombucha",
     "text": "맛있는 콤부차 브랜드 추천해 줘",
     "pageUrl": "https://www.genrank.com/ko-kr/q/food-tea-best-kombucha"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/osulloc",
    "entitySlug": "osulloc",
    "entityId": "324eed08-c4cd-4619-a3b6-26d0dffc1725",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "오설록 공식 제품 페이지(영양정보·상품정보제공고시)",
     "url": "https://www.osulloc.com/kr/ko/shop/item/teashop/20883"
    },
    {
     "label": "Seoul Rituals(섭취 방법 300~500mL)",
     "url": "https://seoulrituals.com/ko/products/osulloc-kombucha-calamango-10-sticks"
    }
   ]
  },
  {
   "id": "montbest-blending-house-kombucha-plain",
   "index": 3,
   "brand": "몽베스트",
   "name": "몽베스트 위드 더 블랜딩 하우스 콤부차 플레인 (5g)",
   "shortName": "위드 더 블랜딩 하우스 콤부차 플레인 (5g)",
   "sentenceName": "몽베스트 위드 더 블랜딩 하우스 콤부차 플레인",
   "cat": "kombucha",
   "group": "kombucha_ai_top",
   "form": "stick",
   "servingDesc": "1스틱(5g)",
   "servingSizeG": 5,
   "servingVolumeMl": null,
   "mixNote": "300mL 물+1스틱(부드럽게), 200mL(강렬), 500mL(목넘김 부드러움) 중 선택",
   "sugar": 0.0,
   "kcal": 10,
   "carb": 4,
   "sodium": 105,
   "caffeine": 6,
   "caffeineDisplay": "6mg 이하/스틱 (공식: 플레인)",
   "caffeineNote": "공식몰 FAQ '제품별 카페인 함량(1포 기준)': 콤부차 플레인 6mg 이하, ABC 3mg 이하, 자몽파인·유자파인·레몬라임·샤인망고 2mg 이하, 타트체리베리·딸기바나나 1mg 이하.",
   "cafShort": "6 mg 이하",
   "altSweeteners": [
    "에리스리톨",
    "수크랄로스"
   ],
   "altText": "에리스리톨·수크랄로스",
   "otherSweetenersNote": "프락토올리고당, 아가베이눌린 함유",
   "notes": "공식 페이지 '스틱 1개당 당류 0g, 10kcal(타트체리베리 15kcal)'. 판매처 이미지 판독은 12kcal로 표기 차이 있어 공식값 10kcal 채택.",
   "flavorReason": "네이버 AI 브리핑 답변에 '몽베스트'로 언급. 공식 라인업 첫 맛 '플레인'.",
   "per1": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 10,
    "caffeine": 6,
    "basis": "1스틱(5g)"
   },
   "per500": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 10,
    "caffeine": 6,
    "basis": "1스틱을 500mL 물에 탄 경우(=1스틱과 동일)"
   },
   "genrank": {
    "kind": "question",
    "rank": 5,
    "score": 11.0,
    "ci": "±9.9",
    "mentions": "4/24",
    "scoreSource": "public_question_page",
    "mentionsMatchApi": true,
    "shortLabel": "콤부차 질문",
    "shortBadge": "GenRank · 콤부차 질문 5위",
    "scoreText": "11.0점",
    "question": {
     "slug": "food-tea-best-kombucha",
     "text": "맛있는 콤부차 브랜드 추천해 줘",
     "pageUrl": "https://www.genrank.com/ko-kr/q/food-tea-best-kombucha"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/%EB%AA%BD%EB%B2%A0%EC%8A%A4%ED%8A%B8-%EC%BD%A4%EB%B6%80%EC%B0%A8",
    "entitySlug": "몽베스트-콤부차",
    "entityId": "a654ed14-9f11-42fb-a8b4-2387f1380049",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "몽베스트 공식 페이지(당류 0g·10kcal·카페인 함량·물 양)",
     "url": "http://montbest.co.kr/WithTheBlendingHouse"
    },
    {
     "label": "끼니플랜(랭킹닭컴 상세 이미지 판독: 1개입 12kcal·탄수화물 4g·나트륨 105mg·에리스리톨)",
     "url": "https://gginiplan.kr/mall/product/rankingdak/F000012337%23%ED%94%8C%EB%A0%88%EC%9D%B8"
    }
   ]
  },
  {
   "id": "sunmanc-kombucha-lemon",
   "index": 4,
   "brand": "선망",
   "name": "선망 콤부차 레몬 (5g)",
   "shortName": "콤부차 레몬 (5g)",
   "sentenceName": "선망 콤부차 레몬",
   "cat": "kombucha",
   "group": "kombucha_ai_top",
   "form": "stick",
   "servingDesc": "1포(5g)",
   "servingSizeG": 5,
   "servingVolumeMl": null,
   "mixNote": "물 250~400mL에 1포",
   "sugar": 0.0,
   "kcal": 15,
   "carb": 4,
   "sodium": 230,
   "caffeine": 4.6,
   "caffeineDisplay": "4.6mg/스틱 (레몬, 공식 수출몰 표기; 같은 페이지 Q&A 5.7mg, 전 맛 1~6mg)",
   "caffeineNote": "한품(Hanpoom) 제품 정보: 레몬 1스틱당 카페인 4.6mg, 같은 페이지 Q&A에는 5.7mg로 혼재. 브랜드 안내 '전 맛 1~6mg 이하'.",
   "cafShort": "4.6 mg",
   "altSweeteners": [
    "에리스리톨",
    "수크랄로스"
   ],
   "altText": "에리스리톨·수크랄로스",
   "otherSweetenersNote": "프락토올리고당, 비타민C 100mg(1포)",
   "notes": "당류 0g·알코올 0%·보성녹차 발효. 나트륨 230mg(1포).",
   "flavorReason": "네이버 AI탭 답변에 '선망 콤부차'로 언급. 첫 출시 레몬·복숭아 중 대표 '레몬'.",
   "per1": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 15,
    "caffeine": 4.6,
    "basis": "1포(5g)"
   },
   "per500": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 15,
    "caffeine": 4.6,
    "basis": "1스틱을 500mL 물에 탄 경우(=1스틱과 동일)"
   },
   "genrank": {
    "kind": "question",
    "rank": 6,
    "score": 9.6,
    "ci": "±9.4",
    "mentions": "4/24",
    "scoreSource": "public_question_page",
    "mentionsMatchApi": true,
    "shortLabel": "콤부차 질문",
    "shortBadge": "GenRank · 콤부차 질문 6위",
    "scoreText": "9.6점",
    "question": {
     "slug": "food-tea-best-kombucha",
     "text": "맛있는 콤부차 브랜드 추천해 줘",
     "pageUrl": "https://www.genrank.com/ko-kr/q/food-tea-best-kombucha"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/%EC%84%A0%EB%A7%9D",
    "entitySlug": "선망",
    "entityId": "b28d8bec-172e-44c9-a179-1d9efd9af6be",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "한품(공식 수출몰) 선망 콤부차 레몬 제품정보 — 1스틱 15kcal·당류 0g·카페인 4.6mg·나트륨 230mg·비타민C 100mg",
     "url": "https://hanpoom.com/en/products/%EC%84%A0%EB%A7%9D-%EC%BD%A4%EB%B6%80%EC%B0%A8-%EB%A0%88%EB%AA%AC-5g-x-10%EA%B0%9C%EC%9E%85"
    },
    {
     "label": "인아웃 — 콤부차 레몬(선망) 5g 15kcal·탄수화물 4g·나트륨 230mg",
     "url": "https://www.inout.team/search/food/detail/PGelmI4Bf0j9hRB0p87P"
    },
    {
     "label": "끼니플랜(닥다몰 판독: 원재료·영양성분)",
     "url": "https://gginiplan.kr/mall/product/drdiary/1000000943%23%EB%A0%88%EB%AA%AC"
    },
    {
     "label": "선망 공식몰",
     "url": "https://sunmanc.com/product/%EC%84%A0%EB%A7%9D-%EC%BD%A4%EB%B6%80%EC%B0%A8-%EB%A0%88%EB%AA%AC%EB%B3%B5%EC%88%AD%EC%95%84%EC%83%A4%EC%9D%B8%EB%A8%B8%EC%8A%A4%EC%BA%A3%EC%9E%90%EB%AA%BD%EC%82%AC%EA%B3%BC%ED%8C%8C%EC%9D%B8%EC%95%A0%ED%94%8C%EC%B2%B4%EB%A6%AC-10%EA%B0%9C%EC%9E%85/18/"
    }
   ]
  },
  {
   "id": "ediya-kombucha-grapefruit-orange",
   "index": 5,
   "brand": "이디야",
   "name": "이디야 콤부차 자몽오렌지 (6g 스틱)",
   "shortName": "콤부차 자몽오렌지 (6g 스틱)",
   "sentenceName": "이디야 콤부차 자몽오렌지",
   "cat": "kombucha",
   "group": "kombucha_ai_top",
   "form": "stick",
   "servingDesc": "1스틱(6g)",
   "servingSizeG": 6,
   "servingVolumeMl": null,
   "mixNote": "찬물 250mL에 1스틱",
   "sugar": 0.84,
   "kcal": 20,
   "carb": 5.4,
   "sodium": 245,
   "caffeine": null,
   "caffeineDisplay": "미표기",
   "caffeineNote": "스틱 제품 표시사항에 카페인 없음. (매장 RTD '이디야 콤부차 복숭아 망고/청포도 레몬 315mL'는 이디야커피 공식 표기 카페인 0mg이나 별개 제품.) → 미표기로 표시합니다.",
   "cafShort": "미표기",
   "altSweeteners": [
    "자일로스설탕",
    "수크랄로스"
   ],
   "altText": "자일로스설탕·수크랄로스",
   "otherSweetenersNote": "하얀설탕·자일로스설탕 함유 → 스틱 6개 중 유일하게 당류 0g 초과(1g 미만). 프락토올리고당 함유.",
   "notes": "당류 16.8g/총 20스틱 = 0.84g/스틱(표시상 1g 미만). 나트륨 4,896mg/20 = 244.8mg/스틱.",
   "flavorReason": "Claude·Gemini 답변에 '이디야 콤부차 자몽오렌지'로 명시.",
   "per1": {
    "sugar": 0.84,
    "cubes": 0.28,
    "kcal": 20,
    "caffeine": null,
    "basis": "1스틱(6g)"
   },
   "per500": {
    "sugar": 0.84,
    "cubes": 0.28,
    "kcal": 20,
    "caffeine": null,
    "basis": "1스틱을 500mL 물에 탄 경우(=1스틱과 동일)"
   },
   "genrank": {
    "kind": "question",
    "rank": 7,
    "score": 4.9,
    "ci": "±6.8",
    "mentions": "2/24",
    "scoreSource": "public_question_page",
    "mentionsMatchApi": true,
    "shortLabel": "콤부차 질문",
    "shortBadge": "GenRank · 콤부차 질문 7위",
    "scoreText": "4.9점",
    "question": {
     "slug": "food-tea-best-kombucha",
     "text": "맛있는 콤부차 브랜드 추천해 줘",
     "pageUrl": "https://www.genrank.com/ko-kr/q/food-tea-best-kombucha"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/%EC%9D%B4%EB%94%94%EC%95%BC",
    "entitySlug": "이디야",
    "entityId": "584de72b-9e20-4b14-8b4c-fdadcbff42a7",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "풀릭스 허브 — 이디야 콤부차 자몽오렌지(식약처 DB, 총 120g: 400kcal·탄수화물 108g·당류 16.8g·나트륨 4,896mg → 1스틱(6g) 환산)",
     "url": "https://www.poolixhub.io/product/1266690"
    },
    {
     "label": "파스타헬스 — 이디야 콤부차 자몽오렌지 6g 20kcal·당류 1g",
     "url": "https://community.pastahealth.com/foods/RmQKnJVmZ8_kGtiXeCgckUWu9BgMSkMqwDCUVKrJontYPHmIq9Btm511vaGfZH7J2QqR09lG4xQHwRwp9dEnLQ/%EC%9D%B4%EB%94%94%EC%95%BC-%EC%BD%A4%EB%B6%80%EC%B0%A8-%EC%9E%90%EB%AA%BD%EC%98%A4%EB%A0%8C%EC%A7%80-6g"
    }
   ]
  },
  {
   "id": "goldenbrew-organic-green-tea-kombucha",
   "index": 6,
   "brand": "골든브루",
   "name": "골든브루 유기농 그린티 콤부차 오리지널 (480mL)",
   "shortName": "유기농 그린티 콤부차 오리지널 (480mL)",
   "sentenceName": "골든브루 유기농 그린티 콤부차 오리지널",
   "cat": "kombucha",
   "group": "kombucha_ai_top",
   "form": "rtd_bottle",
   "servingDesc": "1병(480mL)",
   "servingSizeG": null,
   "servingVolumeMl": 480,
   "mixNote": null,
   "sugar": 26.88,
   "kcal": 134.4,
   "carb": 33.12,
   "sodium": 24,
   "caffeine": null,
   "caffeineDisplay": "미표기",
   "caffeineNote": "공표 카페인 mg 수치 확인 불가 → 미표기로 표시합니다.",
   "cafShort": "미표기",
   "altSweeteners": [],
   "altText": "없음(유기농 설탕 10%)",
   "otherSweetenersNote": "대체당 없음 — 유기농 설탕 10% 사용(원재료 표기)",
   "notes": "100mL당 28kcal·당류 5.6g → 480mL 병 환산 134.4kcal·당류 26.88g(5.6×4.8).",
   "flavorReason": "브랜드 대표 제품(유기농 그린티 콤부차 오리지널, 480mL 병).",
   "per1": {
    "sugar": 26.88,
    "cubes": 8.96,
    "kcal": 134.4,
    "caffeine": null,
    "basis": "1병(480mL)"
   },
   "per500": {
    "sugar": 28.0,
    "cubes": 9.33,
    "kcal": 140.0,
    "caffeine": null,
    "basis": "같은 농도로 500mL를 마셨을 때(1회 제공량 480mL × 1.042)"
   },
   "genrank": {
    "kind": "question",
    "rank": 9,
    "score": 4.2,
    "ci": "±8.3",
    "mentions": "1/24",
    "scoreSource": "public_question_page",
    "mentionsMatchApi": true,
    "shortLabel": "콤부차 질문",
    "shortBadge": "GenRank · 콤부차 질문 9위",
    "scoreText": "4.2점",
    "question": {
     "slug": "food-tea-best-kombucha",
     "text": "맛있는 콤부차 브랜드 추천해 줘",
     "pageUrl": "https://www.genrank.com/ko-kr/q/food-tea-best-kombucha"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/%EA%B3%A8%EB%93%A0%EB%B8%8C%EB%A3%A8",
    "entitySlug": "골든브루",
    "entityId": "7aeb0e0b-0897-4194-8ce4-d98805d750e4",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "킴스오아시스 상품정보(100mL당 28kcal·탄수화물 6.9g·당류 5.6g·나트륨 5mg, 480mL/병)",
     "url": "https://www.kimsoasis.com/product/detail/118069"
    },
    {
     "label": "정보모아요 — 식약처 식품영양성분(100mL 기준)",
     "url": "https://infomoayo.com/info/414235/"
    }
   ]
  },
  {
   "id": "dongsuh-acv-kombucha-peach-passionfruit",
   "index": 7,
   "brand": "동서식품",
   "name": "동서 애사비 콤부차 피치 패션프룻 (5g)",
   "shortName": "동서 애사비 콤부차 피치 패션프룻 (5g)",
   "sentenceName": "동서 애사비 콤부차 피치 패션프룻",
   "cat": "kombucha",
   "group": "kombucha_ai_top",
   "form": "stick",
   "servingDesc": "1스틱(5g)",
   "servingSizeG": 5,
   "servingVolumeMl": null,
   "mixNote": "물 300mL에 1스틱 (자몽오렌지 품목 용법 기준)",
   "sugar": 0.0,
   "kcal": 12,
   "carb": 4,
   "sodium": 170,
   "caffeine": null,
   "caffeineDisplay": "미표기",
   "caffeineNote": "제품 표시사항에 카페인 함량 없음(후기·블로그에 '카페인 들어 있음' 언급뿐). → 미표기로 표시합니다.",
   "cafShort": "미표기",
   "altSweeteners": [
    "에리스리톨",
    "수크랄로스"
   ],
   "altText": "에리스리톨·수크랄로스",
   "otherSweetenersNote": "에리스리톨 0.9g(피치 패션프룻). 같은 라인 자몽오렌지는 13kcal·에리스리톨 0.8g·나트륨 170mg.",
   "notes": "맛별 수치가 조금 다름(자몽오렌지 13kcal·에리스리톨 0.8g).",
   "flavorReason": "네이버 AI 브리핑·AI탭 답변에 '동서 애사비 콤부차'로 명시. 공식 3종(레몬라임·피치패션프룻·파인애플망고) 중 대표 1종.",
   "per1": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 12,
    "caffeine": null,
    "basis": "1스틱(5g)"
   },
   "per500": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 12,
    "caffeine": null,
    "basis": "1스틱을 500mL 물에 탄 경우(=1스틱과 동일)"
   },
   "genrank": {
    "kind": "question",
    "rank": 10,
    "score": 3.9,
    "ci": "±7.6",
    "mentions": "1/24",
    "scoreSource": "public_question_page",
    "mentionsMatchApi": true,
    "shortLabel": "콤부차 질문",
    "shortBadge": "GenRank · 콤부차 질문 10위",
    "scoreText": "3.9점",
    "question": {
     "slug": "food-tea-best-kombucha",
     "text": "맛있는 콤부차 브랜드 추천해 줘",
     "pageUrl": "https://www.genrank.com/ko-kr/q/food-tea-best-kombucha"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/%EB%8F%99%EC%84%9C%EC%8B%9D%ED%92%88-%EC%B9%B4%EB%88%84-%EB%A7%A5%EC%8B%AC",
    "entitySlug": "동서식품-카누-맥심",
    "entityId": "087e79f0-40a7-4656-9bf5-0e05cb9e9b4c",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "다나와 — 애사비 콤부차 피치 패션프룻 5g 12kcal·탄수화물 4g·당류 0g·나트륨 170mg·에리스리톨 0.9g",
     "url": "https://prod.danawa.com/info/?pcode=122623909"
    },
    {
     "label": "동서식품 공식 브랜드 페이지",
     "url": "http://www.dongsuh.co.kr/product/brand/kombucha"
    },
    {
     "label": "풀릭스 허브 — 애사비 콤부차 자몽오렌지(식약처 DB 13kcal·에리스리톨 0.8g·원재료·용법 300mL)",
     "url": "https://www.poolixhub.io/product/1829612"
    }
   ]
  },
  {
   "id": "coca-cola-original-250",
   "index": 8,
   "brand": "코카콜라",
   "name": "코카콜라 오리지널 (250mL 캔)",
   "shortName": "오리지널 (250mL 캔)",
   "sentenceName": "코카콜라 오리지널",
   "cat": "zero-soda",
   "group": "control_regular",
   "form": "rtd_can",
   "servingDesc": "1캔(250mL)",
   "servingSizeG": null,
   "servingVolumeMl": 250,
   "mixNote": null,
   "sugar": 27.0,
   "kcal": 108,
   "carb": 27,
   "sodium": 8,
   "caffeine": null,
   "caffeineDisplay": "미표기",
   "caffeineNote": "영양성분 표시에 카페인 없음 → 미표기로 표시합니다.",
   "cafShort": "미표기",
   "altSweeteners": [],
   "altText": "없음(액상과당·백설탕)",
   "otherSweetenersNote": "액상과당·백설탕",
   "notes": "일부 표기 112kcal·탄수화물 28g(제조시점 차이).",
   "flavorReason": "편의점 대표 일반 탄산음료.",
   "per1": {
    "sugar": 27.0,
    "cubes": 9.0,
    "kcal": 108,
    "caffeine": null,
    "basis": "1캔(250mL)"
   },
   "per500": {
    "sugar": 54.0,
    "cubes": 18.0,
    "kcal": 216.0,
    "caffeine": null,
    "basis": "같은 농도로 500mL를 마셨을 때(1회 제공량 250mL × 2.0)"
   },
   "genrank": null,
   "sources": [
    {
     "label": "다나와 — 코카콜라 250mL(108kcal·탄수화물 27g·당류 27g·나트륨 8mg)",
     "url": "https://prod.danawa.com/info/?pcode=13899221"
    },
    {
     "label": "에누리 가격비교 — 코카콜라 250mL",
     "url": "https://price.enuri.com/catalog/664052"
    }
   ]
  },
  {
   "id": "chilsung-cider-250",
   "index": 9,
   "brand": "롯데칠성",
   "name": "칠성사이다 (250mL 캔)",
   "shortName": "칠성사이다 (250mL 캔)",
   "sentenceName": "칠성사이다",
   "cat": "zero-soda",
   "group": "control_regular",
   "form": "rtd_can",
   "servingDesc": "1캔(250mL)",
   "servingSizeG": null,
   "servingVolumeMl": 250,
   "mixNote": null,
   "sugar": 27.0,
   "kcal": 110,
   "carb": 28,
   "sodium": 5,
   "caffeine": null,
   "caffeineDisplay": "미표기",
   "caffeineNote": null,
   "cafShort": "미표기",
   "altSweeteners": [],
   "altText": "표기 없음",
   "otherSweetenersNote": null,
   "notes": null,
   "flavorReason": "편의점 대표 일반 사이다.",
   "per1": {
    "sugar": 27.0,
    "cubes": 9.0,
    "kcal": 110,
    "caffeine": null,
    "basis": "1캔(250mL)"
   },
   "per500": {
    "sugar": 54.0,
    "cubes": 18.0,
    "kcal": 220.0,
    "caffeine": null,
    "basis": "같은 농도로 500mL를 마셨을 때(1회 제공량 250mL × 2.0)"
   },
   "genrank": null,
   "sources": [
    {
     "label": "다이어트카메라(두잉랩) — 칠성사이다 250mL 110kcal·당류 27g",
     "url": "https://dietcamera.doinglab.com/food/chilsung-cider/"
    },
    {
     "label": "에누리 가격비교 — 칠성사이다 250mL",
     "url": "https://price.enuri.com/catalog/663153"
    }
   ]
  },
  {
   "id": "bokumjari-yuja-tea",
   "index": 10,
   "brand": "복음자리",
   "name": "복음자리 배를 넣어 부드러운 유자차 (원액)",
   "shortName": "배를 넣어 부드러운 유자차 (원액)",
   "sentenceName": "복음자리 배를 넣어 부드러운 유자차",
   "cat": "energy-ion-yuja",
   "group": "control_regular",
   "form": "concentrate",
   "servingDesc": "1잔 = 원액 25g (+물) / 공식 표시는 100g당",
   "servingSizeG": 25,
   "servingVolumeMl": null,
   "mixNote": "1:4 희석 기준(원액 25g + 물 약 100mL → 1잔). 500mL 환산 = 원액 100g + 물 400mL",
   "sugar": 15.5,
   "kcal": 66.25,
   "carb": 16.25,
   "sodium": 2.5,
   "caffeine": null,
   "caffeineDisplay": "미표기",
   "caffeineNote": null,
   "cafShort": "미표기",
   "altSweeteners": [],
   "altText": "없음(당침유자(유자·백설탕), 백설탕)",
   "otherSweetenersNote": "당침유자(유자·백설탕), 백설탕",
   "notes": "1잔 25g 환산: 265×0.25=66.25kcal, 62×0.25=15.5g, 65×0.25=16.25g, 10×0.25=2.5mg. 500mL(원액 100g) 기준은 공식 100g 수치 그대로.",
   "flavorReason": "GenRank '유자차 맛있는 브랜드 추천해 줘' 1위 브랜드(5/24·16.4).",
   "per1": {
    "sugar": 15.5,
    "cubes": 5.17,
    "kcal": 66.25,
    "caffeine": null,
    "basis": "1잔 = 원액 25g (+물) / 공식 표시는 100g당"
   },
   "per500": {
    "sugar": 62.0,
    "cubes": 20.67,
    "kcal": 265,
    "caffeine": null,
    "basis": "1:4 희석으로 500mL 한 병(원액 100g + 물 400mL)"
   },
   "genrank": {
    "kind": "question",
    "rank": 1,
    "score": 16.4,
    "ci": "±15.9",
    "mentions": "5/24",
    "scoreSource": "public_question_page",
    "mentionsMatchApi": true,
    "shortLabel": "유자차 질문",
    "shortBadge": "GenRank · 유자차 질문 1위",
    "scoreText": "16.4점",
    "question": {
     "slug": "food-tea-best-fruit-tea",
     "text": "유자차 맛있는 브랜드 추천해 줘",
     "pageUrl": "https://www.genrank.com/ko-kr/q/food-tea-best-fruit-tea"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/%EB%B3%B5%EC%9D%8C%EC%9E%90%EB%A6%AC",
    "entitySlug": "복음자리",
    "entityId": "ef4c1bbd-d663-4dcd-aa5e-c27b4cdd00fc",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "대상 정원e샵 공식몰 — 100g당 265kcal·탄수화물 65g·당류 62g·나트륨 10mg",
     "url": "https://jungoneshop.com/goods/goods_view.php?goodsNo=9193"
    },
    {
     "label": "카페뮤제오 — 복음자리 과육담은 꿀유자차 표준 배합(1:4 희석, 50g당 130kcal·당류 27g)",
     "url": "https://www.caffemuseo.co.kr/goods/goods_view.php?goodsNo=10284"
    }
   ]
  },
  {
   "id": "pocari-sweat-500",
   "index": 11,
   "brand": "동아오츠카",
   "name": "포카리스웨트 (500mL)",
   "shortName": "포카리스웨트 (500mL)",
   "sentenceName": "포카리스웨트",
   "cat": "energy-ion-yuja",
   "group": "control_regular",
   "form": "rtd_bottle",
   "servingDesc": "1병(500mL)",
   "servingSizeG": null,
   "servingVolumeMl": 500,
   "mixNote": null,
   "sugar": 29.0,
   "kcal": 120,
   "carb": 30,
   "sodium": 250,
   "caffeine": null,
   "caffeineDisplay": "미표기",
   "caffeineNote": null,
   "cafShort": "미표기",
   "altSweeteners": [],
   "altText": "없음(백설탕·액상과당)",
   "otherSweetenersNote": "백설탕·액상과당",
   "notes": null,
   "flavorReason": "편의점 대표 이온음료.",
   "per1": {
    "sugar": 29.0,
    "cubes": 9.67,
    "kcal": 120,
    "caffeine": null,
    "basis": "1병(500mL)"
   },
   "per500": {
    "sugar": 29.0,
    "cubes": 9.67,
    "kcal": 120.0,
    "caffeine": null,
    "basis": "같은 농도로 500mL를 마셨을 때(1회 제공량 500mL × 1.0)"
   },
   "genrank": null,
   "sources": [
    {
     "label": "다나와 — 포카리스웨트 500mL(120kcal·탄수화물 30g·당류 29g·나트륨 250mg)",
     "url": "https://prod.danawa.com/info/?cate=16255368&pcode=28192490"
    },
    {
     "label": "에누리 가격비교 — 포카리스웨트 500mL",
     "url": "https://price.enuri.com/catalog/668510"
    }
   ]
  },
  {
   "id": "narangd-cider-zero-245",
   "index": 12,
   "brand": "동아오츠카",
   "name": "나랑드 사이다 제로 (245mL 캔)",
   "shortName": "나랑드 사이다 제로 (245mL 캔)",
   "sentenceName": "나랑드 사이다 제로",
   "cat": "zero-soda",
   "group": "control_zero",
   "form": "rtd_can",
   "servingDesc": "1캔(245mL)",
   "servingSizeG": null,
   "servingVolumeMl": 245,
   "mixNote": null,
   "sugar": 0.0,
   "kcal": 0,
   "carb": 0,
   "sodium": 45,
   "caffeine": null,
   "caffeineDisplay": "미표기",
   "caffeineNote": null,
   "cafShort": "미표기",
   "altSweeteners": [
    "아세설팜칼륨",
    "수크랄로스"
   ],
   "altText": "아세설팜칼륨·수크랄로스",
   "otherSweetenersNote": "오리지널(플레인) 기준. 파인애플·그린애플은 알룰로오스 1g·탄수화물 1g 표기.",
   "notes": "개정 표기(탄수화물 1g·알룰로오스 1.0g·나트륨 60mg)도 유통 — 구매 시점 포장 확인 필요.",
   "flavorReason": "GenRank 탄산음료 및 주스 카테고리 1위(131.1).",
   "per1": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 0,
    "caffeine": null,
    "basis": "1캔(245mL)"
   },
   "per500": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 0.0,
    "caffeine": null,
    "basis": "같은 농도로 500mL를 마셨을 때(1회 제공량 245mL × 2.041)"
   },
   "genrank": {
    "kind": "category",
    "rank": 1,
    "score": 131.1,
    "scoreRaw": 131.123,
    "previousRank": 1,
    "shortLabel": "탄산 카테고리",
    "shortBadge": "GenRank · 탄산 카테고리 1위",
    "scoreText": "131.1점",
    "category": {
     "key": "products-food-softdrinks",
     "name": "탄산음료 및 주스",
     "questions": 8,
     "brands": 435,
     "pageUrl": "https://www.genrank.com/ko-kr/c/products-food-softdrinks"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/%EB%82%98%EB%9E%91%EB%93%9C-%EC%82%AC%EC%9D%B4%EB%8B%A4-%EC%A0%9C%EB%A1%9C",
    "entitySlug": "나랑드-사이다-제로",
    "entityId": "91c6c9b9-b700-4ebf-926a-b5cd872d9379",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "에누리 가격비교 — 나랑드 사이다 제로 245mL(0kcal·당류 0g·나트륨 45mg)",
     "url": "https://price.enuri.com/catalog/101959144"
    },
    {
     "label": "동아오츠카 공식 제품 페이지",
     "url": "https://www.donga-otsuka.co.kr/sub2/sub1_5.asp"
    }
   ]
  },
  {
   "id": "pepsi-zero-lime-250",
   "index": 13,
   "brand": "롯데칠성",
   "name": "펩시 제로슈거 라임향 (250mL 캔)",
   "shortName": "펩시 제로슈거 라임향 (250mL 캔)",
   "sentenceName": "펩시 제로슈거 라임향",
   "cat": "zero-soda",
   "group": "control_zero",
   "form": "rtd_can",
   "servingDesc": "1캔(250mL)",
   "servingSizeG": null,
   "servingVolumeMl": 250,
   "mixNote": null,
   "sugar": 0.0,
   "kcal": 0,
   "carb": 0,
   "sodium": null,
   "caffeine": null,
   "caffeineDisplay": "미표기",
   "caffeineNote": "원재료에 카페인(향미증진제) 표기되어 있으나 함량은 미표기 → 미표기로 표시합니다.",
   "cafShort": "미표기",
   "altSweeteners": [
    "아스파탐",
    "아세설팜칼륨",
    "수크랄로스"
   ],
   "altText": "아스파탐·아세설팜칼륨·수크랄로스",
   "otherSweetenersNote": null,
   "notes": "나트륨 250mL 표기 확인 못 함(1.25L 페트는 100mL당 15mg 표기).",
   "flavorReason": "GenRank 탄산음료 및 주스 카테고리 2위(120.9).",
   "per1": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 0,
    "caffeine": null,
    "basis": "1캔(250mL)"
   },
   "per500": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 0.0,
    "caffeine": null,
    "basis": "같은 농도로 500mL를 마셨을 때(1회 제공량 250mL × 2.0)"
   },
   "genrank": {
    "kind": "category",
    "rank": 2,
    "score": 120.9,
    "scoreRaw": 120.854,
    "previousRank": 2,
    "shortLabel": "탄산 카테고리",
    "shortBadge": "GenRank · 탄산 카테고리 2위",
    "scoreText": "120.9점",
    "category": {
     "key": "products-food-softdrinks",
     "name": "탄산음료 및 주스",
     "questions": 8,
     "brands": 435,
     "pageUrl": "https://www.genrank.com/ko-kr/c/products-food-softdrinks"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/%ED%8E%A9%EC%8B%9C-%EC%A0%9C%EB%A1%9C%EC%8A%88%EA%B1%B0-%EB%9D%BC%EC%9E%84%ED%96%A5",
    "entitySlug": "펩시-제로슈거-라임향",
    "entityId": "19b94014-1e7b-4db9-8fe6-8018bde4cfbd",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "다나와 — 펩시콜라 제로슈거 라임향 250mL(0kcal)",
     "url": "https://prod.danawa.com/info/?pcode=16428779"
    },
    {
     "label": "파스타헬스 — 펩시 제로 슈거 라임향 250mL 0kcal",
     "url": "https://community.pastahealth.com/foods/uUl-srBH0KHPYp95nhuF1hB6uDNAVQo1TLiRtQBY92MC3qzV-z5y29wsv4GOKKAGFnKGuUtltd9j8bnVzGqwQw/%ED%8E%A9%EC%8B%9C-%EC%A0%9C%EB%A1%9C-%EC%8A%88%EA%B1%B0-%EB%9D%BC%EC%9E%84%ED%96%A5-250ml"
    },
    {
     "label": "다르당 — 펩시제로슈거 라임향 원재료·감미료",
     "url": "https://dardang.com/product/cmq3376s2000011zaxvpp7efv"
    }
   ]
  },
  {
   "id": "coca-cola-zero-250",
   "index": 14,
   "brand": "코카콜라",
   "name": "코카콜라 제로 (250mL 캔)",
   "shortName": "제로 (250mL 캔)",
   "sentenceName": "코카콜라 제로",
   "cat": "zero-soda",
   "group": "control_zero",
   "form": "rtd_can",
   "servingDesc": "1캔(250mL)",
   "servingSizeG": null,
   "servingVolumeMl": 250,
   "mixNote": null,
   "sugar": 0.0,
   "kcal": 0,
   "carb": 0,
   "sodium": 19,
   "caffeine": null,
   "caffeineDisplay": "미표기",
   "caffeineNote": "원재료에 '천연카페인(향미증진제)' 표기, 함량 미표기 → 미표기로 표시합니다. (식약처 DB 나트륨 15mg, 다나와 19mg)",
   "cafShort": "미표기",
   "altSweeteners": [
    "아스파탐",
    "아세설팜칼륨"
   ],
   "altText": "아스파탐·아세설팜칼륨",
   "otherSweetenersNote": null,
   "notes": null,
   "flavorReason": "GenRank 탄산음료 및 주스 카테고리 7위(56.2).",
   "per1": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 0,
    "caffeine": null,
    "basis": "1캔(250mL)"
   },
   "per500": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 0.0,
    "caffeine": null,
    "basis": "같은 농도로 500mL를 마셨을 때(1회 제공량 250mL × 2.0)"
   },
   "genrank": {
    "kind": "category",
    "rank": 7,
    "score": 56.2,
    "scoreRaw": 56.2373,
    "previousRank": 7,
    "shortLabel": "탄산 카테고리",
    "shortBadge": "GenRank · 탄산 카테고리 7위",
    "scoreText": "56.2점",
    "category": {
     "key": "products-food-softdrinks",
     "name": "탄산음료 및 주스",
     "questions": 8,
     "brands": 435,
     "pageUrl": "https://www.genrank.com/ko-kr/c/products-food-softdrinks"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/%EC%BD%94%EC%B9%B4%EC%BD%9C%EB%9D%BC-%EC%A0%9C%EB%A1%9C%EC%8A%88%EA%B1%B0",
    "entitySlug": "코카콜라-제로슈거",
    "entityId": "30619b62-6205-45a1-864a-7289fa75837b",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "다나와 — 코카콜라 제로 250mL(0kcal·당류 0g·나트륨 19mg)",
     "url": "https://prod.danawa.com/info/?pcode=3156888"
    },
    {
     "label": "스피드몰 상품정보고시 — 코카콜라 제로 250mL 원재료(아스파탐·아세설팜칼륨·천연카페인)",
     "url": "https://www.speedmall.co.kr/product/AUCZG"
    }
   ]
  },
  {
   "id": "chojeong-sparkling-500",
   "index": 15,
   "brand": "일화",
   "name": "초정탄산수 (500mL)",
   "shortName": "초정탄산수 (500mL)",
   "sentenceName": "초정탄산수",
   "cat": "zero-soda",
   "group": "control_zero",
   "form": "rtd_bottle",
   "servingDesc": "1병(500mL)",
   "servingSizeG": null,
   "servingVolumeMl": 500,
   "mixNote": null,
   "sugar": 0.0,
   "kcal": 0,
   "carb": 0,
   "sodium": 0,
   "caffeine": null,
   "caffeineDisplay": "미표기",
   "caffeineNote": null,
   "cafShort": "미표기",
   "altSweeteners": [],
   "altText": "없음(정제수, 이산화탄소)",
   "otherSweetenersNote": "원재료: 정제수, 이산화탄소",
   "notes": null,
   "flavorReason": "GenRank 탄산음료 및 주스 카테고리 4위(84.5)·'맛있는 탄산수' 질문 2위.",
   "per1": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 0,
    "caffeine": null,
    "basis": "1병(500mL)"
   },
   "per500": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 0.0,
    "caffeine": null,
    "basis": "같은 농도로 500mL를 마셨을 때(1회 제공량 500mL × 1.0)"
   },
   "genrank": {
    "kind": "category",
    "rank": 4,
    "score": 84.5,
    "scoreRaw": 84.4941,
    "previousRank": 4,
    "shortLabel": "탄산 카테고리",
    "shortBadge": "GenRank · 탄산 카테고리 4위",
    "scoreText": "84.5점",
    "category": {
     "key": "products-food-softdrinks",
     "name": "탄산음료 및 주스",
     "questions": 8,
     "brands": 435,
     "pageUrl": "https://www.genrank.com/ko-kr/c/products-food-softdrinks"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/%EC%B4%88%EC%A0%95%ED%83%84%EC%82%B0%EC%88%98",
    "entitySlug": "초정탄산수",
    "entityId": "69d7b731-e516-4821-9b39-a878f5a97eed",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "먹스캔 — 초정탄산수 500mL(식약처 DB 0kcal·당류 0g·나트륨 0mg)",
     "url": "https://mukscan.com/p/1980041500462/%EC%B4%88%EC%A0%95%ED%83%84%EC%82%B0%EC%88%98"
    },
    {
     "label": "이마트 에브리데이 상품정보 — 초정탄산수 500mL",
     "url": "https://emile.emarteveryday.co.kr/product/ProductView?skuCode=8801223100179&strCode=4006"
    }
   ]
  },
  {
   "id": "monster-ultra-355",
   "index": 16,
   "brand": "몬스터",
   "name": "몬스터 에너지 울트라 (355mL 캔)",
   "shortName": "에너지 울트라 (355mL 캔)",
   "sentenceName": "몬스터 에너지 울트라",
   "cat": "energy-ion-yuja",
   "group": "control_zero",
   "form": "rtd_can",
   "servingDesc": "1캔(355mL)",
   "servingSizeG": null,
   "servingVolumeMl": 355,
   "mixNote": null,
   "sugar": 0.0,
   "kcal": 14,
   "carb": 4,
   "sodium": 275,
   "caffeine": 100,
   "caffeineDisplay": "100mg/캔 (표기)",
   "caffeineNote": "제품 표시 카페인 함량 100mg(355mL). 몬스터 공식 페이지 '100mg 카페인·0g 당류·14kcal'.",
   "cafShort": "100 mg",
   "altSweeteners": [
    "에리스리톨",
    "수크랄로스",
    "아세설팜칼륨"
   ],
   "altText": "에리스리톨·수크랄로스·아세설팜칼륨",
   "otherSweetenersNote": "에리스리톨 2g",
   "notes": "지니어트 등 일부 2차 DB는 카페인 150mg으로 표기하나 제조사·표시 기준 100mg 채택.",
   "flavorReason": "GenRank 에너지 및 스포츠 음료 카테고리 1위(169.4)·'제로 칼로리 에너지 드링크' 질문 1위.",
   "per1": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 14,
    "caffeine": 100,
    "basis": "1캔(355mL)"
   },
   "per500": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 19.72,
    "caffeine": 140.85,
    "basis": "같은 농도로 500mL를 마셨을 때(1회 제공량 355mL × 1.408)"
   },
   "genrank": {
    "kind": "category",
    "rank": 1,
    "score": 169.4,
    "scoreRaw": 169.384,
    "previousRank": 1,
    "shortLabel": "에너지 카테고리",
    "shortBadge": "GenRank · 에너지 카테고리 1위",
    "scoreText": "169.4점",
    "category": {
     "key": "products-food-energy-drinks",
     "name": "에너지 및 스포츠 음료",
     "questions": 8,
     "brands": 321,
     "pageUrl": "https://www.genrank.com/ko-kr/c/products-food-energy-drinks"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/%EB%AA%AC%EC%8A%A4%ED%84%B0-%EC%97%90%EB%84%88%EC%A7%80-%EC%9A%B8%ED%8A%B8%EB%9D%BC",
    "entitySlug": "몬스터-에너지-울트라",
    "entityId": "87391043-3e75-4e87-86ad-609879a369aa",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "에누리 가격비교 — 몬스터 에너지 울트라 355mL(카페인 100mg·14kcal·당류 0g·에리스리톨 2g·나트륨 275mg)",
     "url": "https://price.enuri.com/catalog/14583173"
    },
    {
     "label": "몬스터 에너지 공식 — 몬스터 에너지 울트라(14kcal·100mg 카페인·0g 당류)",
     "url": "https://www.monsterenergy.com/ko-kr/energy-drinks/monster-ultra/%EB%AA%AC%EC%8A%A4%ED%84%B0-%EC%97%90%EB%84%88%EC%A7%80-%EC%9A%B8%ED%8A%B8%EB%9D%BC/"
    },
    {
     "label": "먹스캔 — 식약처 DB 355mL 영양성분",
     "url": "https://mukscan.com/p/19980449002555/%EB%AA%AC%EC%8A%A4%ED%84%B0%EC%97%90%EB%84%88%EC%A7%80-%EC%9A%B8%ED%8A%B8%EB%9D%BC"
    }
   ]
  },
  {
   "id": "redbull-sugarfree-250",
   "index": 17,
   "brand": "레드불",
   "name": "Red Bull Sugarfree (250mL 캔)",
   "shortName": "Red Bull Sugarfree (250mL 캔)",
   "sentenceName": "Red Bull Sugarfree",
   "cat": "energy-ion-yuja",
   "group": "control_zero",
   "form": "rtd_can",
   "servingDesc": "1캔(250mL)",
   "servingSizeG": null,
   "servingVolumeMl": 250,
   "mixNote": null,
   "sugar": 0.0,
   "kcal": 5,
   "carb": 0,
   "sodium": 105,
   "caffeine": 62.5,
   "caffeineDisplay": "62.5mg/캔 (한국 표기)",
   "caffeineNote": "레드불 코리아 Q&A '250mL 한 캔 카페인 62.5mg'. 글로벌 영문 페이지는 80mg으로 표기(지역 차이).",
   "cafShort": "62.5 mg",
   "altSweeteners": [
    "수크랄로스",
    "아세설팜칼륨"
   ],
   "altText": "수크랄로스·아세설팜칼륨",
   "otherSweetenersNote": "타우린 1,000mg",
   "notes": null,
   "flavorReason": "GenRank 에너지 및 스포츠 음료 카테고리 2위(110.9).",
   "per1": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 5,
    "caffeine": 62.5,
    "basis": "1캔(250mL)"
   },
   "per500": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 10.0,
    "caffeine": 125.0,
    "basis": "같은 농도로 500mL를 마셨을 때(1회 제공량 250mL × 2.0)"
   },
   "genrank": {
    "kind": "category",
    "rank": 2,
    "score": 110.9,
    "scoreRaw": 110.9226,
    "previousRank": 2,
    "shortLabel": "에너지 카테고리",
    "shortBadge": "GenRank · 에너지 카테고리 2위",
    "scoreText": "110.9점",
    "category": {
     "key": "products-food-energy-drinks",
     "name": "에너지 및 스포츠 음료",
     "questions": 8,
     "brands": 321,
     "pageUrl": "https://www.genrank.com/ko-kr/c/products-food-energy-drinks"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/red-bull-sugarfree-2",
    "entitySlug": "red-bull-sugarfree-2",
    "entityId": "a46ce80c-2e5f-4be4-82d5-7c501360e2f8",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "레드불 코리아 공식 성분·영양정보 페이지(250mL 5kcal·당류 0g·나트륨 105mg)",
     "url": "https://www.redbull.com/kr-ko/energydrink/products/red-bull-sugarfree-ingredients-list"
    },
    {
     "label": "레드불 코리아 Q&A(250mL 카페인 62.5mg)",
     "url": "https://www.redbull.com/kr-ko/energydrink/questions/are-there-any-benefits-of-drinking-red-bull"
    },
    {
     "label": "다나와 — 레드불 슈가프리 250mL(카페인 62.5mg·5kcal·당류 0g)",
     "url": "https://prod.danawa.com/info/?pcode=3780053"
    }
   ]
  },
  {
   "id": "hotsix-theking-zero-355",
   "index": 18,
   "brand": "롯데칠성",
   "name": "핫식스 더킹 제로 (355mL 캔)",
   "shortName": "핫식스 더킹 제로 (355mL 캔)",
   "sentenceName": "핫식스 더킹 제로",
   "cat": "energy-ion-yuja",
   "group": "control_zero",
   "form": "rtd_can",
   "servingDesc": "1캔(355mL)",
   "servingSizeG": null,
   "servingVolumeMl": 355,
   "mixNote": null,
   "sugar": 0.0,
   "kcal": 10,
   "carb": 8.5,
   "sodium": 120,
   "caffeine": 100,
   "caffeineDisplay": "100mg/캔 (표기)",
   "caffeineNote": "제품 표시 카페인 함량 100mg(355mL).",
   "cafShort": "100 mg",
   "altSweeteners": [
    "에리스리톨",
    "수크랄로스",
    "아세설팜칼륨",
    "소비톨"
   ],
   "altText": "에리스리톨·수크랄로스·아세설팜칼륨·소비톨",
   "otherSweetenersNote": "에리스리톨 6g",
   "notes": null,
   "flavorReason": "GenRank 에너지 및 스포츠 음료 카테고리 3위(107.5)·'가성비 좋은 에너지 드링크' 질문 1위.",
   "per1": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 10,
    "caffeine": 100,
    "basis": "1캔(355mL)"
   },
   "per500": {
    "sugar": 0.0,
    "cubes": 0.0,
    "kcal": 14.08,
    "caffeine": 140.85,
    "basis": "같은 농도로 500mL를 마셨을 때(1회 제공량 355mL × 1.408)"
   },
   "genrank": {
    "kind": "category",
    "rank": 3,
    "score": 107.5,
    "scoreRaw": 107.4638,
    "previousRank": 3,
    "shortLabel": "에너지 카테고리",
    "shortBadge": "GenRank · 에너지 카테고리 3위",
    "scoreText": "107.5점",
    "category": {
     "key": "products-food-energy-drinks",
     "name": "에너지 및 스포츠 음료",
     "questions": 8,
     "brands": 321,
     "pageUrl": "https://www.genrank.com/ko-kr/c/products-food-energy-drinks"
    },
    "entityUrl": "https://www.genrank.com/ko-kr/e/%ED%95%AB%EC%8B%9D%EC%8A%A4-%EB%8D%94%ED%82%B9-%EC%A0%9C%EB%A1%9C",
    "entitySlug": "핫식스-더킹-제로",
    "entityId": "d7fb50b9-23bb-4895-8bd1-fd18f5d19b8b",
    "edition": "2026-53",
    "editionDate": "2026-12-27",
    "weekStart": "2026-12-27"
   },
   "sources": [
    {
     "label": "다나와 — 핫식스 더킹 제로 355mL(카페인 100mg·10kcal·당류 0g·에리스리톨 6g·나트륨 120mg)",
     "url": "https://prod.danawa.com/info/?pcode=17372537"
    },
    {
     "label": "에누리 가격비교 — 핫식스 더킹 제로 355mL",
     "url": "https://price.enuri.com/catalog/101596526"
    }
   ]
  }
 ]
};
