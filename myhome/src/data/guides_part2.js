/**
 * TellMyName Editorial Studio ,  Long-Form Original Guides (Part 2: Global Food, Careers, Mobility, Privacy Tech, Guides 5-8)
 */

export const GUIDES_PART_2 = [
  {
    slug: 'global-street-food-guide',
    category: { ko: '세계 미식 탐구', en: 'Global Street Food' },
    readTime: { ko: '6분 읽기', en: '6 min read' },
    publishedAt: '2026-11-25',
    updatedAt: '2026-12-06',
    heroImage: '/r2/foods/00010.webp',
    author: { ko: 'TellMyName 편집팀 (글로벌 식문화 리서치)', en: 'TellMyName Editorial Studio (Global Food Research)' },
    title: {
      ko: '세계 대표 길거리 음식과 미식 문화 탐구: 아시아·유럽·아메리카 비교',
      en: 'Global Street Food Encyclopedia: Comparing Culinary Traditions Across Asia, Europe, and the Americas'
    },
    summary: {
      ko: '방콕의 팟타이, 멕시코시티의 타코, 오사카의 타코야키, 나폴리의 프리타 피자까지 세계 도시의 길거리 음식이 탄생한 배경과 맛의 공식을 비교합니다.',
      en: 'From Bangkok Pad Thai and Mexico City tacos to Osaka takoyaki and Naples street pizza, how urban labor, trade routes, and local ingredients forged iconic street foods.'
    },
    koHtml: `
      <p>한 도시의 식문화를 가장 빠르고 솔직하게 이해하는 방법은 고급 레스토랑이 아니라 시장과 길거리 포장마차를 들여다보는 것입니다. 길거리 음식은 오랜 세월 노동자와 상인, 여행자들에게 합리적인 가격으로 높은 열량과 풍미를 제공하며 진화해 왔습니다. 오늘날에는 유네스코 무형문화유산으로 등재된 싱가포르 호커 문화처럼 도시 정체성의 핵심으로 평가받습니다.</p>

      <h2>1. 대륙별 대표 길거리 음식 비교</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>지역 / 도시</th>
              <th>대표 음식</th>
              <th>조리 도구·방식</th>
              <th>맛의 핵심 공식</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>태국 방콕</strong></td>
              <td>팟타이 (Pad Thai)</td>
              <td>강불 웍(Wok) 볶음</td>
              <td>타마린드 산미 + 팜슈거 단맛 + 피시소스 짠맛</td>
            </tr>
            <tr>
              <td><strong>일본 오사카</strong></td>
              <td>타코야키 · 오코노미야키</td>
              <td>주철 철판 구이</td>
              <td>다시 육수 반죽 + 우스터 소스 + 가쓰오부시 감칠맛</td>
            </tr>
            <tr>
              <td><strong>멕시코시티</strong></td>
              <td>타코 알 파스토르</td>
              <td>수직 회전 그릴 + 토르티야</td>
              <td>아치오테 양념 돼지고기 + 구운 파인애플 + 라임·고수</td>
            </tr>
            <tr>
              <td><strong>이탈리아 나폴리</strong></td>
              <td>피자 아 포르타폴리오</td>
              <td>고온 화덕 90초 굽기</td>
              <td>산 마르차노 토마토 + 모차렐라 + 바질, 접어서 휴대</td>
            </tr>
            <tr>
              <td><strong>베트남 하노이</strong></td>
              <td>반미 (Bánh Mì)</td>
              <td>바삭한 쌀가루 바게트 샌드위치</td>
              <td>프랑스 제빵 기술 + 파테·돼지고기 + 무·당근 피클</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. 동남아시아 야시장: 불맛과 네 가지 맛의 균형</h2>
      <p>방콕, 타이베이, 페낭, 호찌민의 길거리 음식은 <strong>단맛·짠맛·신맛·매운맛</strong>의 네 축을 즉석에서 조율하는 능력이 뛰어납니다. 특히 베트남의 반미(Bánh Mì)는 프랑스 식민지 시절 유입된 바게트 빵에 쌀가루를 섞어 겉은 얇게 바삭하고 속은 가볍게 개량한 뒤, 현지식 돼지고기·고수·새콤한 피클을 채워 넣어 동서양 식문화 융합의 대표 사례가 되었습니다.</p>

      <h2>3. 아메리카 대륙: 옥수수 토르티야와 이민 문화의 결합</h2>
      <p>멕시코의 타코 알 파스토르(Tacos al Pastor)는 20세기 초 레바논 이민자들이 들여온 수직 회전 고기 구이(샤와르마) 방식에 멕시코의 돼지고기·아치오테 고추 양념·파인애플·옥수수 토르티야가 결합해 탄생했습니다. 그릇이나 포크 없이 손으로 바로 먹을 수 있는 토르티야 구조 덕분에 도시 어디서나 빠르게 즐길 수 있는 완벽한 스트리트 푸드로 정착했습니다.</p>

      <h2>4. 유럽의 길거리 음식: 서민들의 한 끼에서 세계적 유산으로</h2>
      <p>이탈리아 나폴리의 '피자 아 포르타폴리오(지갑처럼 네 번 접어 먹는 피자)'는 본래 항구 노동자들이 걸어가며 저렴하게 배를 채우던 음식이었습니다. 벨기에의 프리츠(두 번 튀긴 감자튀김)나 독일 베를린의 커리부어스트 역시 전후 복구기 노동자들의 열량 공급원으로 출발해 오늘날 도시를 상징하는 미식 아이콘이 되었습니다.</p>

      <h2>5. 여행지에서 길거리 음식을 안전하고 맛있게 즐기는 기준</h2>
      <ul>
        <li><strong>회전율이 빠른 곳 고르기</strong>: 현지 손님이 줄을 서서 계속 회전하는 노점은 식재료가 오래 머물지 않아 신선도가 높습니다.</li>
        <li><strong>눈앞에서 고온 조리되는 메뉴 우선</strong>: 갓 볶거나 튀겨 김이 나는 음식은 상온에 오래 둔 음식보다 위생적으로 안전합니다.</li>
        <li><strong>지역별 향신료·알레르기 확인</strong>: 땅콩, 갑각류, 고수, 피시소스 사용 여부를 미리 확인하면 훨씬 쾌적한 미식 경험을 할 수 있습니다.</li>
      </ul>

      <div class="guide-ref-box">
        <h3>참고 자료 및 출처</h3>
        <ul>
          <li>UNESCO Intangible Cultural Heritage, Hawker Culture in Singapore (2020) & Art of Neapolitan Pizzaiuolo (2017).</li>
          <li>FAO (Food and Agriculture Organization), Urban Street Food Traditions & Safety Guidelines.</li>
        </ul>
      </div>
    `,
    enHtml: `
      <p>The fastest, most honest way to understand a city's culture is rarely a white-tablecloth dining room, it is its street stalls and night markets. For centuries, street food has fed workers, merchants, and travelers with affordable, high-energy meals shaped by local harvests and trade routes. Today, traditions like Singapore's hawker centers are recognized by UNESCO as living cultural heritage.</p>

      <h2>1. Iconic Street Foods Around the World</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>City / Region</th>
              <th>Signature Dish</th>
              <th>Cooking Method</th>
              <th>Core Flavor Formula</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Bangkok, Thailand</strong></td>
              <td>Pad Thai</td>
              <td>High-heat wok stir-fry</td>
              <td>Tamarind acidity + palm sugar + fish sauce</td>
            </tr>
            <tr>
              <td><strong>Osaka, Japan</strong></td>
              <td>Takoyaki & Okonomiyaki</td>
              <td>Cast-iron griddle</td>
              <td>Dashi-infused batter + savory glaze + bonito flakes</td>
            </tr>
            <tr>
              <td><strong>Mexico City</strong></td>
              <td>Tacos al Pastor</td>
              <td>Vertical spit + corn tortilla</td>
              <td>Achiote-marinated pork + roasted pineapple + lime</td>
            </tr>
            <tr>
              <td><strong>Naples, Italy</strong></td>
              <td>Pizza a Portafoglio</td>
              <td>90-second wood-fired oven</td>
              <td>San Marzano tomato + mozzarella, folded to walk</td>
            </tr>
            <tr>
              <td><strong>Hanoi, Vietnam</strong></td>
              <td>Bánh Mì</td>
              <td>Crisp rice-flour baguette</td>
              <td>French baking + pâté, herbs, and pickled daikon/carrot</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. Southeast Asia: Wok Heat and Four-Way Flavor Balance</h2>
      <p>Street vendors across Bangkok, Taipei, Penang, and Hanoi excel at balancing sweet, salty, sour, and spicy elements to order. Vietnam's <em>Bánh Mì</em> exemplifies culinary fusion: bakers lightened the French baguette with rice flour for an airy, shatter-crisp crust, then layered it with savory pork, fresh cilantro, chilies, and tangy pickled vegetables.</p>

      <h2>3. The Americas: Cross-Cultural Trade on a Tortilla</h2>
      <p>Mexico City's <em>Tacos al Pastor</em> emerged in the early 20th century when Lebanese immigrants introduced vertical spit-roasting (shawarma), which local cooks adapted with pork, dried chilies, achiote paste, pineapple, and warm corn tortillas, creating a portable, utensil-free urban staple.</p>

      <h2>4. Europe: Working-Class Fuel Turned Heritage</h2>
      <p>Naples' folded <em>Pizza a Portafoglio</em> ("wallet pizza") originally nourished dockworkers on the move. Similarly, Belgian twice-fried frites and Berlin's post-war Currywurst began as inexpensive calories for rebuilding cities before becoming beloved regional emblems.</p>

      <h2>5. Practical Tips for Enjoying Street Food Safely</h2>
      <ul>
        <li><strong>Follow high turnover</strong>: Busy stalls with local lines cycle through fresh ingredients continuously.</li>
        <li><strong>Prefer cooked-to-order heat</strong>: Piping-hot wok dishes, grilled skewers, and freshly baked items minimize food-safety risk.</li>
        <li><strong>Watch common allergens</strong>: Peanuts, shellfish, fish sauce, and sesame appear frequently across street cuisines.</li>
      </ul>

      <div class="guide-ref-box">
        <h3>References & Further Reading</h3>
        <ul>
          <li>UNESCO Intangible Cultural Heritage, Hawker Culture in Singapore (2020) & Neapolitan Pizzaiuolo (2017).</li>
          <li>UN Food and Agriculture Organization (FAO), Global Street Food Safety Manuals.</li>
        </ul>
      </div>
    `
  },
  {
    slug: 'ai-era-career-landscape',
    category: { ko: '직업 · 커리어 분석', en: 'Careers & Future of Work' },
    readTime: { ko: '7분 읽기', en: '7 min read' },
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-06',
    heroImage: '/r2/jobs/00512.webp',
    author: { ko: 'TellMyName 편집팀 (직업·산업 리서치)', en: 'TellMyName Editorial Studio (Labor & Tech Research)' },
    title: {
      ko: 'AI 시대 직업 지형도의 변화: 자동화되는 직무와 새로 떠오르는 전문 직군 분석',
      en: 'The Career Landscape in the AI Era: Which Tasks Are Automating and Which Roles Are Growing'
    },
    summary: {
      ko: '생성형 AI와 로보틱스 확산 속에서 직업 자체가 사라지기보다 내부 과업이 어떻게 재편되는지, 국제 노동 보고서 기준으로 핵심 역량과 유망 직군을 정리했습니다.',
      en: 'An evidence-based look at how generative AI and automation reshape job tasks rather than simply erasing titles, highlighting growing roles and durable human skills.'
    },
    koHtml: `
      <p>인공지능 기술이 빠르게 발전하면서 "내 직업은 앞으로도 살아남을까?"라는 질문이 전 세계 직장인과 학생들의 공통 관심사가 되었습니다. 세계경제포럼(WEF)의 '미래 일자리 보고서'와 OECD 노동 시장 분석을 종합해 보면, 현실의 변화는 특정 직업이 하루아침에 통째로 사라지기보다 <strong>직무 내부의 반복 과업이 AI로 넘어가고 판단·책임·대인 조율 과업의 비중이 커지는 방향</strong>으로 전개되고 있습니다.</p>

      <h2>1. 직무 유형별 AI 영향도와 변화 방향</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>직무 영역</th>
              <th>자동화·보조 비중이 높은 과업</th>
              <th>인간 전문가 가치가 높아지는 과업</th>
              <th>향후 전망</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>소프트웨어 · 데이터</strong></td>
              <td>보일러플레이트 코드, 단순 쿼리, 테스트 초안</td>
              <td>시스템 아키텍처, 보안 검증, 비즈니스 문제 정의</td>
              <td>도구 숙련도에 따른 생산성 격차 확대</td>
            </tr>
            <tr>
              <td><strong>콘텐츠 · 디자인</strong></td>
              <td>단순 요약, 배경 합성, 1차 시안 대량 생성</td>
              <td>브랜드 전략, 현장 취재, 저작권·윤리 검수, 아트 디렉팅</td>
              <td>기획·검수 중심의 시니어 역량 중시</td>
            </tr>
            <tr>
              <td><strong>의료 · 돌봄 · 교육</strong></td>
              <td>의무기록 요약, 영상 1차 판독 보조, 맞춤 문제 생성</td>
              <td>복합 진단 책임, 환자 공감, 대면 코칭 및 동기 부여</td>
              <td>고령화와 맞물려 지속적 인력 수요 증가</td>
            </tr>
            <tr>
              <td><strong>현장 기술 · 에너지</strong></td>
              <td>센서 이상 탐지, 예지 정비 스케줄링</td>
              <td>전력망·반도체 설비 시공, 로보틱스 현장 유지보수</td>
              <td>물리적 숙련 기술직 가치 재평가</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. 새롭게 수요가 커지는 4대 전문 직군</h2>
      <ul>
        <li><strong>AI 신뢰성·거버넌스 전문가</strong>: 모델의 환각(Hallucination), 편향, 개인정보 유출, 규제 준수(EU AI Act 등)를 감사하고 통제하는 역할입니다.</li>
        <li><strong>에너지 전환·그리드 엔지니어</strong>: AI 데이터센터 전력 수요 폭증과 재생에너지 확대로 송배전망, 에너지저장장치(ESS), 열관리 엔지니어 수요가 급증하고 있습니다.</li>
        <li><strong>도메인 융합 프로덕트 매니저</strong>: 법률·의료·제조·물류 현장의 병목을 이해하고 AI 워크플로우를 실제 업무 프로세스에 안전하게 녹여내는 직군입니다.</li>
        <li><strong>휴먼 케어·경험 설계 전문가</strong>: 심리 상담, 재활 치료, 고령자 돌봄, 오프라인 커뮤니티 운영처럼 인간 간의 신뢰와 물리적 상호작용이 본질인 영역입니다.</li>
      </ul>

      <h2>3. AI 시대에 커리어를 지키는 3가지 실전 전략</h2>
      <p>첫째, <strong>결과물 작성자에서 검증자·책임자로 시야를 넓혀야 합니다.</strong> AI가 10초 만에 초안을 뽑아낼 수 있는 시대에는 "이 초안의 전제가 틀리지 않았는가", "현장 데이터와 일치하는가"를 판별하는 비판적 검증 능력이 곧 실력입니다.</p>
      <p>둘째, <strong>자신만의 1차 현장 데이터를 축적하세요.</strong> 인터넷에 이미 공개된 일반 지식은 모델이 쉽게 대체하지만 특정 산업 현장에서 직접 부딪히며 쌓은 고객 맥락, 협상 경험, 문제 해결 기록은 대체하기 어렵습니다.</p>
      <p>셋째, <strong>인접 분야를 연결하는 T자형 역량</strong>을 갖추면 변화 속도가 빨라도 유연하게 직무를 전환할 수 있습니다.</p>

      <div class="guide-ref-box">
        <h3>참고 자료 및 출처</h3>
        <ul>
          <li>World Economic Forum (WEF), <em>The Future of Jobs Report</em> (2025).</li>
          <li>OECD, <em>Employment Outlook: Artificial Intelligence and the Labour Market</em>.</li>
        </ul>
      </div>
    `,
    enHtml: `
      <p>As generative AI and robotics mature, workers and students everywhere ask which careers will endure. Evidence from the World Economic Forum's <em>Future of Jobs Report</em> and OECD labor studies points to a nuanced shift: rather than wiping out entire job titles overnight, AI is unbundling roles, automating repetitive drafting and sorting tasks while raising the premium on judgment, accountability, and human coordination.</p>

      <h2>1. How Different Career Domains Are Shifting</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>Domain</th>
              <th>Tasks Increasingly Automated</th>
              <th>High-Value Human Work</th>
              <th>Outlook</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Software & Data</strong></td>
              <td>Boilerplate code, basic SQL, initial test drafts</td>
              <td>System architecture, security audits, problem framing</td>
              <td>Widening leverage for AI-fluent engineers</td>
            </tr>
            <tr>
              <td><strong>Media & Design</strong></td>
              <td>Routine summaries, rough layout variations</td>
              <td>Original reporting, brand strategy, art direction, QA</td>
              <td>Shift toward editorial curation and accountability</td>
            </tr>
            <tr>
              <td><strong>Healthcare & Education</strong></td>
              <td>Chart transcription, screening assistance, drill prep</td>
              <td>Complex clinical judgment, empathy, mentorship</td>
              <td>Strong structural growth with aging populations</td>
            </tr>
            <tr>
              <td><strong>Skilled Trades & Energy</strong></td>
              <td>Predictive sensor diagnostics, dispatch routing</td>
              <td>Grid modernization, fab installation, robotics service</td>
              <td>Rising valuation of physical-world expertise</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. Four Fast-Growing Specialist Tracks</h2>
      <ul>
        <li><strong>AI Governance & Evaluation Specialists</strong>: Auditing models for hallucinations, bias, privacy leakage, and regulatory compliance.</li>
        <li><strong>Power Grid & Thermal Engineers</strong>: Expanding transmission capacity, battery storage, and cooling systems for energy-intensive compute infrastructure.</li>
        <li><strong>Domain-Native Workflow Architects</strong>: Translating messy clinical, legal, or supply-chain bottlenecks into reliable human-in-the-loop software.</li>
        <li><strong>Human Care & Community Professionals</strong>: Physical therapy, counseling, elder care, and in-person hospitality where trust cannot be synthetic.</li>
      </ul>

      <h2>3. Three Durable Career Habits</h2>
      <p>First, move from <strong>drafter to verifier</strong>: when first drafts are cheap, spotting subtle factual, legal, or architectural errors becomes the core skill. Second, cultivate <strong>first-hand domain context</strong>, customer relationships, field observations, and operational intuition that never existed in public training data. Third, build <strong>T-shaped breadth</strong> connecting technical fluency with one deep industry vertical.</p>

      <div class="guide-ref-box">
        <h3>References & Further Reading</h3>
        <ul>
          <li>World Economic Forum (WEF), <em>The Future of Jobs Report</em> (2025).</li>
          <li>OECD, <em>Employment Outlook: AI and the Labour Market</em>.</li>
        </ul>
      </div>
    `
  },
  {
    slug: 'mobility-engineering-history',
    category: { ko: '자동차 · 모빌리티 공학', en: 'Mobility & Automotive' },
    readTime: { ko: '6분 읽기', en: '6 min read' },
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-06',
    heroImage: '/r2/cars/00512.webp',
    author: { ko: 'TellMyName 편집팀 (모빌리티 리서치)', en: 'TellMyName Editorial Studio (Mobility Research)' },
    title: {
      ko: '이동 수단의 공학사: 내연기관에서 전기차·자율주행·도심항공모빌리티(UAM)까지',
      en: 'History of Mobility Engineering: From Internal Combustion to EVs, Autonomous Driving, and Urban Air Mobility'
    },
    summary: {
      ko: '마차와 증기기관에서 출발한 이동 수단이 에너지 밀도와 소프트웨어 제어를 만나 어떻게 전기차와 자율주행, UAM으로 진화하고 있는지 핵심 기술 지표를 비교합니다.',
      en: 'Comparing powertrains, energy density, autonomy levels (SAE L0-L5), and eVTOL aviation to understand how modern transportation is being re-engineered.'
    },
    koHtml: `
      <p>인류 문명의 속도는 이동 수단의 동력원이 바뀔 때마다 한 단계씩 도약했습니다. 19세기 증기기관과 철도가 대륙을 연결했고 20세기 내연기관 자동차가 개인의 이동 자유를 열었다면, 21세기 모빌리티는 <strong>전동화(Electrification)</strong>와 <strong>소프트웨어 정의 차량(SDV)</strong>, 그리고 3차원 항공 이동으로 무게 중심을 옮기고 있습니다.</p>

      <h2>1. 주요 자동차 파워트레인 공학적 비교</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>방식</th>
              <th>내연기관 (ICE)</th>
              <th>하이브리드 (HEV)</th>
              <th>배터리 전기차 (BEV)</th>
              <th>수소전기차 (FCEV)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>에너지 전달 효율</strong></td>
              <td>약 25~38%</td>
              <td>약 40~45%</td>
              <td>약 75~85%</td>
              <td>약 45~55%</td>
            </tr>
            <tr>
              <td><strong>구동 특성</strong></td>
              <td>다단 변속기 필요, 엔진 진동·소음</td>
              <td>저속 모터 보조, 회생제동 활용</td>
              <td>정지 상태에서 최대 토크, 부품 수 대폭 감소</td>
              <td>모터 구동, 배기가스 없이 수증기 배출</td>
            </tr>
            <tr>
              <td><strong>충전·주유 시간</strong></td>
              <td>약 3~5분</td>
              <td>약 3~5분</td>
              <td>급속 20~40분 / 완속 6~10시간</td>
              <td>약 5분 (충전소 인프라 제약)</td>
            </tr>
            <tr>
              <td><strong>강점 영역</strong></td>
              <td>장거리·극한 오지 인프라</td>
              <td>연비와 장거리 편의성 균형</td>
              <td>도심 주행, 유지비 절감, 정숙성</td>
              <td>대형 상용 트럭·장거리 버스</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. 스케이트보드 플랫폼: 전기차는 왜 실내 공간이 넓어질까</h2>
      <p>내연기관 자동차는 앞쪽 보닛 아래에 무거운 엔진과 변속기를 넣고 차체 중앙 바닥을 관통하는 구동축(드라이브샤프트) 터널을 만들어야 했습니다. 반면 전기차 전용 플랫폼은 얇고 평평한 배터리 팩을 차체 바닥 전체에 깔고 앞뒤 차축에 소형 전기모터를 배치합니다. 덕분에 무게 중심이 낮아져 코너링 안정성이 좋아지고 바닥이 평평해져 같은 차체 길이에서도 훨씬 넉넉한 실내 공간을 확보할 수 있습니다.</p>

      <h2>3. 자율주행 SAE 0~5단계의 현실적 이해</h2>
      <p>미국자동차공학회(SAE)는 자율주행을 0단계(비자동화)부터 5단계(완전 자동화)로 구분합니다. 현재 대다수 양산차에 탑재된 차선 유지 보조(LKA)와 스마트 크루즈 컨트롤 조합은 <strong>레벨 2(부분 자동화)</strong>로, 운전자가 항상 전방을 주시하며 책임을 집니다. 특정 고속도로 구간이나 도심 한정 구역(ODD)에서 시스템이 주행을 책임지는 <strong>레벨 3~4</strong> 단계가 상용화 확대를 시험 중이며 카메라·레이더·라이다(LiDAR) 센서 융합과 악천후 대응 안전 검증이 핵심 과제로 남아 있습니다.</p>

      <h2>4. 도심항공모빌리티(UAM)와 eVTOL의 과제</h2>
      <p>전기 수직이착륙기(eVTOL)는 활주로 없이 도심 옥상(버티포트)에서 수직으로 이륙해 공항이나 외곽 거점을 15~20분 만에 연결하는 차세대 이동 수단입니다. 여러 개의 소형 전기 로터를 분산 배치해 헬리콥터 대비 소음을 크게 줄였지만 상용화 안착을 위해서는 항공 당국의 엄격한 형식 증명(감항 인증), 배터리 에너지 밀도 향상, 저고도 도심 관제 체계 구축이 선행되어야 합니다.</p>

      <div class="guide-ref-box">
        <h3>참고 자료 및 출처</h3>
        <ul>
          <li>SAE International, J3016 Taxonomy and Definitions for Terms Related to Driving Automation Systems.</li>
          <li>International Energy Agency (IEA), <em>Global EV Outlook</em> (2025).</li>
          <li>FAA / EASA, Powered-Lift & eVTOL Airworthiness Certification Frameworks.</li>
        </ul>
      </div>
    `,
    enHtml: `
      <p>Every leap in human mobility has been unlocked by a new propulsion and control architecture. Steam and rail bridged continents in the 19th century; internal combustion democratized personal travel in the 20th. Today, transportation is shifting toward <strong>electrification</strong>, <strong>software-defined vehicles (SDVs)</strong>, and low-altitude electric aviation.</p>

      <h2>1. Comparing Modern Vehicle Powertrains</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Internal Combustion (ICE)</th>
              <th>Hybrid (HEV)</th>
              <th>Battery Electric (BEV)</th>
              <th>Fuel Cell (FCEV)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Tank/Plug-to-Wheel Efficiency</strong></td>
              <td>~25-38%</td>
              <td>~40-45%</td>
              <td>~75-85%</td>
              <td>~45-55%</td>
            </tr>
            <tr>
              <td><strong>Drivetrain Feel</strong></td>
              <td>Multi-gear transmission, engine NVH</td>
              <td>Electric assist + regenerative braking</td>
              <td>Instant peak torque, far fewer moving parts</td>
              <td>Electric drive, water vapor tailpipe</td>
            </tr>
            <tr>
              <td><strong>Refuel / Recharge</strong></td>
              <td>3-5 minutes</td>
              <td>3-5 minutes</td>
              <td>20-40 min DC fast / 6-10 hr AC</td>
              <td>~5 min (limited station network)</td>
            </tr>
            <tr>
              <td><strong>Best-Fit Role</strong></td>
              <td>Remote regions without grid access</td>
              <td>Balanced range and efficiency</td>
              <td>Daily urban/suburban driving, low upkeep</td>
              <td>Heavy-duty commercial trucks & buses</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. Why Dedicated EV Platforms Unlock More Cabin Space</h2>
      <p>Gasoline vehicles require a large front engine bay, multi-speed gearbox, exhaust routing, and a central transmission tunnel. Dedicated "skateboard" EV platforms place a flat battery pack beneath the floor with compact motors directly on the axles. This lowers the center of gravity for sharper handling while delivering a completely flat cabin floor and longer wheelbase within the same exterior footprint.</p>

      <h2>3. Understanding Autonomous Driving (SAE Levels 0-5)</h2>
      <p>SAE J3016 defines six tiers of driving automation. Most consumer driver-assistance suites today (adaptive cruise + lane centering) sit at <strong>Level 2</strong>, meaning the human driver remains continuously responsible. <strong>Levels 3 and 4</strong> transfer driving responsibility within a defined Operational Design Domain (ODD), such as geofenced urban robotaxis or highway traffic jams, relying on camera, radar, and LiDAR sensor fusion plus rigorous edge-case validation.</p>

      <h2>4. Urban Air Mobility (UAM) and eVTOL Engineering</h2>
      <p>Electric vertical takeoff and landing (eVTOL) aircraft aim to connect city vertiports and airports in 15-20 minutes using distributed electric rotors that run far quieter than helicopters. Scaling safely requires aviation type certification, higher gravimetric battery density, and automated low-altitude air-traffic management.</p>

      <div class="guide-ref-box">
        <h3>References & Further Reading</h3>
        <ul>
          <li>SAE International, J3016 Driving Automation Standards.</li>
          <li>International Energy Agency (IEA), <em>Global EV Outlook</em> (2025).</li>
        </ul>
      </div>
    `
  },
  {
    slug: 'deterministic-hash-privacy',
    category: { ko: '기술 · 개인정보 보호', en: 'Tech & Privacy Design' },
    readTime: { ko: '5분 읽기', en: '5 min read' },
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-06',
    heroImage: '/r2/houses/00760.webp',
    author: { ko: 'TellMyName 편집팀 (웹 아키텍처 리서치)', en: 'TellMyName Editorial Studio (Web Architecture)' },
    title: {
      ko: '결정론적 해시(FNV-1a)와 무저장(Zero-Storage) 웹 아키텍처의 원리',
      en: 'How Deterministic Hashing (FNV-1a) Enables Fast, Zero-Storage Privacy-First Web Apps'
    },
    summary: {
      ko: '서버 데이터베이스에 사용자 입력을 저장하지 않고도 항상 동일한 결과를 재현하는 결정론적 해시 함수의 작동 원리와 개인정보 보호 설계를 알기 쉽게 설명합니다.',
      en: 'A plain-language technical explainer of how FNV-1a deterministic hashing reproduces consistent interactive results entirely in-browser without storing personal data.'
    },
    koHtml: `
      <p>웹에서 이름이나 생년월일을 입력하는 인터랙티브 콘텐츠를 이용할 때 많은 사용자가 가장 먼저 걱정하는 부분은 <strong>"내가 입력한 이름이 서버 데이터베이스에 기록되지 않을까?"</strong>라는 점입니다. TellMyName 플랫폼은 이 문제를 근본적으로 차단하기 위해 <strong>결정론적 해시(Deterministic Hash) 기반의 무저장(Zero-Storage) 아키텍처</strong>를 채택했습니다.</p>

      <h2>1. 결정론적 해시 함수란 무엇인가</h2>
      <p>해시 함수(Hash Function)는 임의 길이의 문자열을 고정된 크기의 정수로 변환하는 수학적 연산입니다. '결정론적(Deterministic)'이라는 말은 <strong>같은 입력을 넣으면 시간이나 기기가 달라져도 언제나 정확히 같은 숫자가 나온다</strong>는 뜻입니다.</p>
      <p>TellMyName에서 활용하는 <strong>FNV-1a (Fowler-Noll-Vo)</strong> 알고리즘은 32비트 오프셋 값(<code>2166136261</code>)에서 출발해 문자열의 각 바이트를 순서대로 XOR 연산하고 소수(<code>16777619</code>)를 곱하는 단순하면서도 균일한 분포 특성을 가집니다. 글자 하나만 바뀌어도(눈사태 효과, Avalanche Effect) 결과 정수가 크게 달라지기 때문에, 비슷한 이름이라도 0~999단계 전체에 고르게 분산됩니다.</p>

      <h2>2. 일반 DB 저장 방식 vs 무저장(Zero-Storage) 방식 비교</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>항목</th>
              <th>일반 DB 저장 방식</th>
              <th>TellMyName 무저장(Zero-Storage) 방식</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>사용자 입력 보관</strong></td>
              <td>서버 DB에 이름·결과·IP 로그 저장</td>
              <td><strong>저장 안 함</strong> (브라우저 메모리에서 즉시 계산 후 소멸)</td>
            </tr>
            <tr>
              <td><strong>결과 일관성</strong></td>
              <td>DB 조회를 통해 과거 기록 재호출</td>
              <td>동일 문자열 해시 연산으로 매번 동일 결과 재현</td>
            </tr>
            <tr>
              <td><strong>개인정보 유출 위험</strong></td>
              <td>DB 침해 시 사용자 입력 이력 노출 우려</td>
              <td>저장된 개인정보 자체가 없어 구조적 원천 차단</td>
            </tr>
            <tr>
              <td><strong>응답 속도</strong></td>
              <td>서버 왕복·DB 쿼리 지연 발생</td>
              <td>밀리초(ms) 단위 즉시 연산</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>3. 암호학적 해시(SHA-256)와 비암호학적 해시(FNV-1a)의 차이</h2>
      <p>비밀번호 보관이나 전자서명에는 보안 강도가 매우 높은 SHA-256 같은 암호학적 해시가 필수입니다. 반면 UI 매칭, 해시 테이블 인덱싱, 엔터테인먼트 결과 배정처럼 빠른 속도와 균등 분포가 목적인 영역에서는 FNV-1a나 MurmurHash 같은 경량 비암호학적 해시가 훨씬 효율적입니다. TellMyName은 개인 인증이나 보안 토큰을 다루지 않으며 순수하게 문자열을 0~999(또는 1~401) 정수로 균등 사상하는 용도로만 해시를 사용합니다.</p>

      <h2>4. 웹 서비스 이용 시 개인정보 보호를 확인하는 3가지 습관</h2>
      <ul>
        <li><strong>회원가입·이메일 강요 여부</strong>: 단순 테스트나 계산기에 불필요한 회원가입, 전화번호, 소셜 로그인을 요구한다면 데이터 수집 목적을 점검해 보세요.</li>
        <li><strong>개인정보처리방침의 저장 항목 명시</strong>: 실제로 어떤 데이터를 서버에 저장하고 보관 기간이 얼마인지 구체적으로 밝히고 있는지 확인하는 것이 안전합니다.</li>
        <li><strong>브라우저 네트워크 탭 확인</strong>: 입력한 텍스트가 외부 추적 서버로 전송되지 않고 클라이언트 안에서 처리되는지 확인하면 투명성을 직접 검증할 수 있습니다.</li>
      </ul>

      <div class="guide-ref-box">
        <h3>참고 자료 및 출처</h3>
        <ul>
          <li>IETF Draft, <em>The FNV Non-Cryptographic Hash Algorithm</em> (Glenn Fowler, Landon Curt Noll, Kiem-Phong Vo).</li>
          <li>MDN Web Docs, Web Privacy & Client-Side Storage Principles.</li>
        </ul>
      </div>
    `,
    enHtml: `
      <p>Whenever people use an interactive name-based web app, a natural privacy question arises: <em>"Is my name being logged in a database somewhere?"</em> To eliminate that concern by design, the TellMyName platform uses a <strong>Zero-Storage, deterministic hashing architecture</strong> where matching happens mathematically without storing user input.</p>

      <h2>1. What Is Deterministic Hashing?</h2>
      <p>A hash function maps any text string to a fixed-size integer. "Deterministic" means the exact same input always produces the exact same output across any device or browser, without needing to look up a past record in a database.</p>
      <p>The <strong>FNV-1a (Fowler-Noll-Vo)</strong> algorithm begins with a 32-bit offset basis (<code>2166136261</code>), XORs each byte of the input string, and multiplies by the FNV prime (<code>16777619</code>). Thanks to its strong avalanche distribution, changing even a single character yields a completely different number, distributing names evenly across all levels.</p>

      <h2>2. Traditional Database Storage vs. Zero-Storage Design</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Traditional Database Model</th>
              <th>TellMyName Zero-Storage Model</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Input Retention</strong></td>
              <td>Stores user names, results, and logs on servers</td>
              <td><strong>None</strong> ,  computed transiently in browser memory</td>
            </tr>
            <tr>
              <td><strong>Result Consistency</strong></td>
              <td>Queries stored records from a backend DB</td>
              <td>Recomputed identically via deterministic math</td>
            </tr>
            <tr>
              <td><strong>Data-Breach Surface</strong></td>
              <td>User history exposed if database is compromised</td>
              <td>Zero stored user input to leak</td>
            </tr>
            <tr>
              <td><strong>Latency</strong></td>
              <td>Requires server round-trip & DB read/write</td>
              <td>Sub-millisecond local computation</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>3. Cryptographic vs. Non-Cryptographic Hashes</h2>
      <p>Security-critical tasks like password storage or digital signatures require cryptographic hashes such as SHA-256. For fast, uniform distribution in hash tables or interactive matching apps that never handle credentials, lightweight non-cryptographic hashes like FNV-1a deliver ideal speed and uniformity.</p>

      <h2>4. Three Quick Privacy Checks for Any Web Tool</h2>
      <ul>
        <li><strong>Watch for unnecessary sign-ups</strong>: Simple calculators and quizzes should not require email, phone numbers, or social logins.</li>
        <li><strong>Read the data-retention clause</strong>: Reputable publishers clearly disclose whether inputs are stored and how ad/analytics cookies work.</li>
        <li><strong>Client-side transparency</strong>: Computing results locally in the browser keeps personal text off remote databases.</li>
      </ul>

      <div class="guide-ref-box">
        <h3>References & Further Reading</h3>
        <ul>
          <li>IETF Draft, <em>The FNV Non-Cryptographic Hash Algorithm</em> (Fowler, Noll, Vo).</li>
          <li>MDN Web Docs, Privacy-First Client-Side Architecture Guidelines.</li>
        </ul>
      </div>
    `
  }
];
