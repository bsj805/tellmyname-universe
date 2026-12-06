/**
 * TellMyName Editorial Studio ,  Long-Form Original Guides (Part 1: Architecture & Housing, Guides 1-4)
 * Bilingual (KO / EN) substantive informational articles for /guides/*
 */

export const GUIDES_PART_1 = [
  {
    slug: 'world-architecture-styles',
    category: { ko: '건축 · 주거 문화', en: 'Architecture & Living' },
    readTime: { ko: '7분 읽기', en: '7 min read' },
    publishedAt: '2026-11-10',
    updatedAt: '2026-12-06',
    heroImage: '/r2/houses/00512.webp',
    author: { ko: 'TellMyName 편집팀 (건축·공간 리서치)', en: 'TellMyName Editorial Studio (Architecture Research)' },
    title: {
      ko: '세계 대표 건축 양식과 주거 공간의 진화: 한옥·고딕·모더니즘·하이테크 비교 가이드',
      en: 'Evolution of World Architectural Styles: Comparing Hanok, Gothic, Modernism, and High-Tech Design'
    },
    summary: {
      ko: '기후와 재료, 기술이 어떻게 인류의 집을 바꾸어 왔는지 4대 대표 건축 양식의 구조적 원리와 공간 철학을 표와 사례로 정리했습니다.',
      en: 'A structural and cultural comparison of how climate, materials, and engineering shaped human shelter across Hanok, Gothic, Modernist, and High-Tech architecture.'
    },
    koHtml: `
      <p>인류가 집을 짓는 방식은 단순한 미적 취향의 문제가 아닙니다. 연평균 기온, 강수량, 주변에서 구할 수 있는 목재와 석재의 종류, 그리고 당대의 구조 공학 수준이 모두 맞물려 하나의 건축 양식을 만들어냅니다. 서울 북촌의 한옥 처마가 여름 햇볕을 막고 겨울 햇볕을 깊숙이 끌어들이는 각도로 꺾여 있듯, 세계 곳곳의 대표 건축물에는 그 땅의 기후와 생활 방식을 풀어낸 공학적 해법이 담겨 있습니다.</p>

      <h2>1. 네 가지 건축 양식 한눈에 비교하기</h2>
      <p>시대를 대표하는 네 가지 양식은 하중을 버티는 구조 방식과 빛을 다루는 태도에서 뚜렷한 차이를 보입니다.</p>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>구분</th>
              <th>전통 한옥 (Hanok)</th>
              <th>고딕 (Gothic)</th>
              <th>모더니즘 (Modernism)</th>
              <th>하이테크 (High-Tech)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>전성기</strong></td>
              <td>조선 시대 (14~19세기)</td>
              <td>중세 유럽 (12~16세기)</td>
              <td>20세기 초·중반 (1920~1960s)</td>
              <td>20세기 후반~현재 (1970s~)</td>
            </tr>
            <tr>
              <td><strong>핵심 재료</strong></td>
              <td>소나무 목재, 황토, 기와, 한지</td>
              <td>석회암, 사암, 스테인드글라스</td>
              <td>철근 콘크리트, 판유리, 강철</td>
              <td>강구조 트러스, 복합 알루미늄, 스마트 글라스</td>
            </tr>
            <tr>
              <td><strong>구조 원리</strong></td>
              <td>기둥·보 결구(가구식) + 온돌·마루 병용</td>
              <td>첨두 아치, 리브 볼트, 플라잉 버트레스</td>
              <td>필로티, 자유 평면, 커튼월</td>
              <td>외골격 구조, 설비 외부 노출, 모듈화</td>
            </tr>
            <tr>
              <td><strong>대표 사례</strong></td>
              <td>경주 양동마을, 서울 북촌 한옥</td>
              <td>파리 노트르담 대성당, 샤르트르 대성당</td>
              <td>빌라 사부아, 낙수장(Fallingwater)</td>
              <td>파리 퐁피두 센터, 런던 거킨 빌딩</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. 전통 한옥: 여름과 겨울을 동시에 견디는 패시브 설계</h2>
      <p>한반도는 여름에 고온다습하고 겨울에 한랭건조한 대륙성 기후를 띱니다. 한옥은 이 상반된 계절 조건을 기계 설비 없이 해결하기 위해 <strong>온돌(구들)</strong>과 <strong>대청마루</strong>라는 두 가지 상반된 시스템을 한 지붕 아래 결합했습니다. 방바닥 아래로 따뜻한 연기를 통과시켜 축열하는 온돌은 겨울 난방을 맡고 땅에서 띄워 바람이 통하게 만든 대청마루는 여름 습기와 열기를 식혀줍니다.</p>
      <p>처마의 깊이도 정교한 계산의 산물입니다. 한반도 중부 기준 하지(남중고도 약 76도)에는 처마가 직사광선을 가려 실내 온도 상승을 막아주고 동지(남중고도 약 29도)에는 낮은 각도의 햇빛이 방 안쪽 깊숙이 들어와 자연 난방을 돕습니다. 못을 거의 쓰지 않고 나무를 깎아 끼워 맞추는 짜맞춤 공법 덕분에 지진이나 습도 변화에도 구조가 유연하게 버팁니다.</p>

      <h2>3. 고딕 건축: 돌의 무게를 빛으로 바꾼 중세 구조 공학</h2>
      <p>12세기 프랑스 일드프랑스 지역에서 시작된 고딕 양식은 두꺼운 석조 벽체가 지붕 하중을 전부 떠받치던 로마네스크 양식의 한계를 깨뜨렸습니다. 핵심 발명은 세 가지입니다. 첫째, 둥근 반원 아치 대신 끝이 뾰족한 <strong>첨두 아치(Pointed Arch)</strong>를 써서 옆으로 밀어내는 힘(측압)을 줄였습니다. 둘째, 천장 무게를 갈비뼈 모양의 <strong>리브 볼트(Rib Vault)</strong>로 모아 기둥으로 흘려보냈습니다. 셋째, 벽 바깥쪽에서 비스듬히 밀어 받치는 <strong>플라잉 버트레스(Flying Buttress)</strong>를 세워 벽체 두께를 획기적으로 줄였습니다.</p>
      <p>하중 부담에서 풀려난 벽면은 거대한 스테인드글라스 창으로 채워졌고 어둡던 석조 공간은 수직성과 채광이 압도하는 공간으로 탈바꿈했습니다.</p>

      <h2>4. 모더니즘: 장식을 덜어내고 기능과 평면을 해방하다</h2>
      <p>산업혁명 이후 대량 생산된 강철과 철근 콘크리트, 대형 판유리는 건축의 문법을 완전히 바꿨습니다. 르 코르뷔지에가 1926년 발표한 '근대 건축의 5원칙'(필로티, 옥상 정원, 자유로운 평면, 가로로 긴 창, 자유로운 입면)은 오늘날 아파트와 오피스 빌딩의 기본 문법이 되었습니다.</p>
      <p>벽이 지붕 무게를 떠받치지 않고 기둥과 슬래브가 하중을 지탱하면서 실내 칸막이를 원하는 대로 배치할 수 있게 되었고 건물 외벽에는 유리 커튼월이 등장했습니다. 프랭크 로이드 라이트의 '낙수장(Fallingwater)'처럼 자연 지형과 콘크리트 캔틸레버를 결합한 유기적 모더니즘 역시 이 시기에 꽃피웠습니다.</p>

      <h2>5. 하이테크와 친환경 건축: 숨기던 설비를 드러내고 에너지를 생산하다</h2>
      <p>1977년 개관한 파리 퐁피두 센터는 배관, 엘리베이터, 철골 트러스를 건물 외벽으로 끌어내어 내부를 기둥 없는 넓은 공간으로 비웠습니다. 이후 하이테크 건축은 단순한 기계미를 넘어 에너지 효율과 탄소 저감으로 진화했습니다. 이중 외피(Double Skin Facade)로 자연 환기를 유도하고 건물 외장재 자체에 태양광 패널(BIPV)을 통합하며 사물인터넷 센서로 냉난방과 채광을 실시간 조절합니다.</p>

      <h2>6. 주거 공간을 볼 때 확인해 보면 좋은 4가지 체크포인트</h2>
      <ul>
        <li><strong>하중 전달 경로</strong>: 지붕과 바닥의 무게가 벽으로 내려가는지, 기둥과 보로 내려가는지 살펴보면 개방감과 리모델링 가능성을 읽을 수 있습니다.</li>
        <li><strong>향(向)과 개구부 비율</strong>: 창이 크다고 무조건 쾌적한 것은 아닙니다. 단열 성능과 차양 계획이 뒷받침되어야 여름 냉방 부하를 줄일 수 있습니다.</li>
        <li><strong>기후 적응 장치</strong>: 처마, 발코니, 중정, 맞통풍 창문처럼 전기를 쓰지 않고 쾌적함을 높이는 패시브 요소가 있는지 확인해 보세요.</li>
        <li><strong>재료의 노화 방식</strong>: 목재, 벽돌, 노출 콘크리트, 금속 패널은 세월이 흐르며 각기 다른 유지보수 주기를 요구합니다.</li>
      </ul>

      <div class="guide-ref-box">
        <h3>참고 자료 및 출처</h3>
        <ul>
          <li>Le Corbusier, <em>Vers une architecture (Towards a New Architecture)</em>, 1923.</li>
          <li>국립민속박물관·문화재청, 한국 전통 한옥 건축 구조 및 온돌 기후 적응 연구 자료.</li>
          <li>UNESCO World Heritage Centre, Gothic Cathedrals Structural Conservation Briefs.</li>
        </ul>
      </div>
    `,
    enHtml: `
      <p>How humans build shelter has never been purely aesthetic. Local climate, precipitation, available timber or stone, and the state of structural engineering all converge to shape every architectural tradition. Just as the curved eaves of a Korean Hanok block high summer sun while welcoming low winter rays, landmark buildings around the world encode practical engineering solutions to their environment.</p>

      <h2>1. Four Landmark Architectural Styles at a Glance</h2>
      <p>Comparing these four movements reveals how load-bearing systems and daylight strategies evolved over eight centuries.</p>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Korean Hanok</th>
              <th>Gothic</th>
              <th>Modernism</th>
              <th>High-Tech</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Peak Era</strong></td>
              <td>Joseon Dynasty (14th-19th c.)</td>
              <td>Medieval Europe (12th-16th c.)</td>
              <td>Early-Mid 20th c. (1920s-1960s)</td>
              <td>Late 20th c.-Present (1970s-)</td>
            </tr>
            <tr>
              <td><strong>Primary Materials</strong></td>
              <td>Pine timber, clay plaster, roof tiles, Hanji paper</td>
              <td>Limestone, sandstone, stained glass</td>
              <td>Reinforced concrete, plate glass, steel</td>
              <td>Steel trusses, aluminum composites, smart glass</td>
            </tr>
            <tr>
              <td><strong>Structural Principle</strong></td>
              <td>Mortise-and-tenon timber frame + Ondol & Maru</td>
              <td>Pointed arches, rib vaults, flying buttresses</td>
              <td>Pilotis, free floor plan, curtain wall</td>
              <td>Exoskeleton frame, exposed services, modularity</td>
            </tr>
            <tr>
              <td><strong>Notable Examples</strong></td>
              <td>Bukchon Hanok Village, Yangdong Village</td>
              <td>Notre-Dame de Paris, Chartres Cathedral</td>
              <td>Villa Savoye, Fallingwater</td>
              <td>Centre Pompidou, 30 St Mary Axe (The Gherkin)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. Traditional Hanok: Passive Design for Dual Extremes</h2>
      <p>The Korean Peninsula experiences humid summers and sub-zero dry winters. Traditional Hanok architecture solved both extremes without mechanical HVAC by pairing two contrasting systems under one roof: <strong>Ondol</strong> (under-floor radiant masonry heating that stores heat from kitchen flues) for winter, and <strong>Daecheong Maru</strong> (an elevated wooden hall open to cross-breezes) for summer humidity.</p>
      <p>Even the eave overhang follows solar geometry. At Korea's mid-latitudes, the summer solstice sun sits near 76 degrees, so deep eaves shade the interior; at the winter solstice near 29 degrees, sunlight penetrates deep into the rooms for passive heating. Interlocking wooden joinery without metal nails also grants resilience against seasonal wood expansion and seismic tremors.</p>

      <h2>3. Gothic Architecture: Turning Stone Weight into Light</h2>
      <p>Emerging in 12th-century France, Gothic builders overcame the heavy, dim masonry walls of Romanesque churches through three interlocking innovations: the <strong>pointed arch</strong> (channeling thrust more vertically), the <strong>ribbed vault</strong> (concentrating roof weight onto discrete piers), and the external <strong>flying buttress</strong> (bracing outward thrust from outside the wall). Freed from carrying the entire roof, walls opened up into towering stained-glass windows.</p>

      <h2>4. Modernism: Structural Freedom and Industrial Materials</h2>
      <p>Mass-produced steel, reinforced concrete, and large-format glass rewrote residential and civic design. Le Corbusier's 1926 <em>Five Points of Architecture</em>, pilotis, roof gardens, free plan, ribbon windows, and free facade, laid the blueprint for contemporary apartments and towers. Because columns and slabs carried loads independently of interior partitions, rooms could adapt flexibly to modern urban life. Meanwhile, Frank Lloyd Wright's Fallingwater showed how cantilevered concrete could integrate dramatically with natural terrain.</p>

      <h2>5. High-Tech and Sustainable Architecture</h2>
      <p>When the Centre Pompidou opened in Paris in 1977, it inverted convention by placing structural trusses, escalators, and color-coded mechanical ducts on the exterior, leaving completely column-free galleries inside. Today's high-tech buildings apply that precision to net-zero energy goals through double-skin facades, building-integrated photovoltaics (BIPV), and real-time thermal sensors.</p>

      <h2>6. Four Practical Lenses for Reading Any Building</h2>
      <ul>
        <li><strong>Load path</strong>: Identify whether walls or columns carry the structure, this dictates openness and future renovation flexibility.</li>
        <li><strong>Orientation and glazing</strong>: Large glass walls require proper shading and low-emissivity coatings to prevent summer heat gain.</li>
        <li><strong>Passive comfort features</strong>: Look for eaves, courtyards, balconies, and cross-ventilation paths that reduce energy reliance.</li>
        <li><strong>Material aging</strong>: Timber, brick, exposed concrete, and coated metal each carry distinct lifecycle maintenance profiles.</li>
      </ul>

      <div class="guide-ref-box">
        <h3>References & Further Reading</h3>
        <ul>
          <li>Le Corbusier, <em>Towards a New Architecture (Vers une architecture)</em>, 1923.</li>
          <li>Cultural Heritage Administration of Korea, Technical Studies on Traditional Hanok Passive Climate Systems.</li>
          <li>UNESCO World Heritage Centre, Structural Engineering Documentation of Gothic Cathedrals.</li>
        </ul>
      </div>
    `
  },
  {
    slug: 'extreme-habitat-engineering',
    category: { ko: '극한 환경 · 공학', en: 'Extreme Engineering' },
    readTime: { ko: '6분 읽기', en: '6 min read' },
    publishedAt: '2026-11-14',
    updatedAt: '2026-12-06',
    heroImage: '/r2/houses/00888.webp',
    author: { ko: 'TellMyName 편집팀 (환경·공학 리서치)', en: 'TellMyName Editorial Studio (Engineering Research)' },
    title: {
      ko: '극한 환경의 인간 주거 공학: 남극 기지·우주정거장·해저 연구실은 어떻게 설계되는가',
      en: 'Extreme Habitat Engineering: How Antarctic Stations, Space Stations, and Undersea Labs Keep Humans Alive'
    },
    summary: {
      ko: '영하 60도 남극 빙원, 진공 우주 궤도, 고압 심해 환경에서 사람이 안전하게 생활하기 위해 적용되는 핵심 건축·생명유지 기술을 분석합니다.',
      en: 'An engineering breakdown of thermal envelopes, pressure hulls, closed-loop life support, and human-factors design in Antarctica, Low Earth Orbit, and undersea habitats.'
    },
    koHtml: `
      <p>우리가 일상에서 당연하게 누리는 중력, 대기압, 적정 습도와 온도가 사라진 곳에서도 인류는 거주 공간을 세워 왔습니다. 남극 대륙의 과학 기지, 고도 400km 상공의 국제우주정거장(ISS), 수심 20m 아래의 해저 연구실은 모두 극한 조건에서 생존과 연구를 동시에 가능하게 만든 주거 공학의 최전선입니다.</p>

      <h2>1. 극한 주거 환경 3곳의 물리적 조건 비교</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>환경</th>
              <th>남극 내륙 기지 (예: 핼리 VI)</th>
              <th>국제우주정거장 (ISS)</th>
              <th>해저 연구실 (예: 아쿠아리우스)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>외부 온도</strong></td>
              <td>영하 55°C ~ 영하 10°C</td>
              <td>영하 157°C(그늘) ~ 영상 121°C(태양)</td>
              <td>영상 18°C ~ 26°C (열전도 매우 높음)</td>
            </tr>
            <tr>
              <td><strong>압력 조건</strong></td>
              <td>고도 영향으로 저기압·저산소</td>
              <td>외부 진공 (내부 1기압 유지 필수)</td>
              <td>수심 10m당 +1기압 상승 (외압 방어)</td>
            </tr>
            <tr>
              <td><strong>핵심 위협</strong></td>
              <td>강풍(블리자드), 눈 적치, 극야 심리 고립</td>
              <td>우주 방사선, 미세 유성체, 미세중력</td>
              <td>수압, 감압병, 높은 습도, 부식</td>
            </tr>
            <tr>
              <td><strong>구조 해법</strong></td>
              <td>유압식 스키 다리 모듈, 삼중 단열 외피</td>
              <td>알루미늄 합금 압력실 + 휘플 방패</td>
              <td>강철 압력 선체 + 포화 잠수 에어록</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. 남극 기지: 눈 속에 파묻히지 않고 이동하는 건축</h2>
      <p>남극 빙붕 위에 일반 건물을 지으면 매년 수 미터씩 쌓이는 눈 무게에 눌려 몇 년 만에 지하로 파묻힙니다. 영국의 <strong>핼리 VI(Halley VI) 남극 기지</strong>는 이 문제를 해결하기 위해 건물 전체를 유압식 다리 위에 올리고 발끝에 대형 스키를 달았습니다. 눈이 쌓이면 다리를 한 번에 하나씩 들어 올려 눈 위로 올라서고 빙붕에 균열이 생기면 모듈을 분리해 불도저로 끌고 안전한 구역으로 이사할 수 있습니다.</p>
      <p>내부 설계에서는 <strong>심리적 쾌적성</strong>이 단열만큼 중요합니다. 해가 뜨지 않는 수개월간의 극야 기간 동안 대원들의 생체 리듬을 지키기 위해 일출을 모방하는 색온도 조절 조명과 천연 목재 마감재, 공용 라운지 색채 계획을 정교하게 배치합니다.</p>

      <h2>3. 국제우주정거장(ISS): 닫힌 순환계(ECLSS)와 다층 방어막</h2>
      <p>우주에서는 공기와 물을 매번 지구에서 실어 나르기 어렵습니다. ISS의 환경제어 및 생명유지시스템(ECLSS)은 승무원의 호흡 수증기와 소변까지 정화해 <strong>90% 이상의 물을 재활용</strong>하고 물 전기분해로 산소를 생산합니다. 외부의 극심한 온도 차이는 다층 단열재(MLI)와 암모니아 냉각 루프 방열판으로 제어합니다.</p>
      <p>초속 7~8km로 날아오는 미세 우주 파편에 대비해 알루미늄 외피 바깥쪽에 얇은 완충 판을 띄워 설치하는 <strong>휘플 방패(Whipple Shield)</strong>를 적용합니다. 파편이 외벽에 부딪히며 기화·분산되어 내부 압력 선체까지 뚫고 들어오지 못하게 막는 원리입니다.</p>

      <h2>4. 해저 연구실: 압력과 포화 잠수의 과학</h2>
      <p>미국 플로리다 키 라르고 연안 수심 약 19m에 위치한 아쿠아리우스(Aquarius) 해저 기지는 우주비행사 훈련에도 쓰입니다. 기지 내부 기압을 바닷물 수압(약 2.5기압)과 같게 맞추면 바닥의 개방형 출입구(문풀, Moon Pool)로 바닷물이 들어오지 않으며 연구원들은 매번 수면으로 올라오지 않고도 하루 수 시간씩 산호초를 연구할 수 있습니다. 대신 임무를 마치고 수면으로 복귀할 때는 체내에 녹아든 질소를 안전하게 빼내기 위해 약 16시간 이상의 감압 절차를 거칩니다.</p>

      <h2>5. 극한 건축 기술이 일반 주거에 남긴 유산</h2>
      <p>극한 환경에서 검증된 기술은 꾸준히 일상 주거로 내려옵니다. 남극 기지의 고기밀·열교 차단 외피 기술은 현대 패시브 하우스(Passive House) 표준의 토대가 되었고 우주정거장의 중수 재활용과 LED 생체 조명 기술은 도심 스마트홈과 수직 농장 설비로 확장되었습니다.</p>

      <div class="guide-ref-box">
        <h3>참고 자료 및 출처</h3>
        <ul>
          <li>British Antarctic Survey (BAS), Halley VI Research Station Architectural & Engineering Overview.</li>
          <li>NASA, Environmental Control and Life Support System (ECLSS) Technical Fact Sheets.</li>
          <li>Florida International University, Aquarius Reef Base Operational Manual.</li>
        </ul>
      </div>
    `,
    enHtml: `
      <p>Even where gravity, atmospheric pressure, and breathable air disappear, engineers have built functioning human habitats. Antarctic research stations, the International Space Station (ISS) orbiting 400 kilometers above Earth, and undersea laboratories represent the outer frontier of architectural and life-support design.</p>

      <h2>1. Comparing Three Extreme Habitat Environments</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>Factor</th>
              <th>Antarctic Station (Halley VI)</th>
              <th>International Space Station (ISS)</th>
              <th>Undersea Lab (Aquarius)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Ambient Temp</strong></td>
              <td>-55°C to -10°C</td>
              <td>-157°C (shadow) to +121°C (sunlit)</td>
              <td>18°C to 26°C (high thermal conductivity)</td>
            </tr>
            <tr>
              <td><strong>Pressure Regime</strong></td>
              <td>High-altitude low pressure</td>
              <td>External vacuum (1 atm interior)</td>
              <td>+1 atm per 10m depth (external crush load)</td>
            </tr>
            <tr>
              <td><strong>Primary Hazards</strong></td>
              <td>Blizzards, snow burial, polar night isolation</td>
              <td>Cosmic radiation, micrometeoroids, microgravity</td>
              <td>Hydrostatic pressure, decompression, corrosion</td>
            </tr>
            <tr>
              <td><strong>Core Solution</strong></td>
              <td>Hydraulic ski-legged modules, triple glazing</td>
              <td>Aluminum pressure hulls + Whipple shielding</td>
              <td>Steel habitat hull + ambient-pressure moon pool</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. Antarctic Stations: Architecture That Walks Above the Snow</h2>
      <p>Conventional buildings placed on an Antarctic ice shelf are quickly buried by drifting snow. The British Antarctic Survey's <strong>Halley VI Research Station</strong> solved this with linked modules mounted on hydraulic legs fitted with giant skis. Crews climb above annual snowfall by lifting legs sequentially, and when ice cracks threaten the site, tractors tow the entire station across the shelf to safer ground.</p>
      <p>Human-factors engineering is equally critical during months of polar darkness. Designers incorporate circadian-tuned daylight lamps, warm timber interiors, and acoustic zoning to protect crew sleep cycles and mental well-being.</p>

      <h2>3. The International Space Station: Closed-Loop Life Support</h2>
      <p>Resupplying water and oxygen from Earth is extraordinarily expensive, so the ISS relies on its Environmental Control and Life Support System (ECLSS) to recycle <strong>over 90% of cabin water</strong> from humidity condensate and urine, generating oxygen through electrolysis. Extreme orbital temperature swings are managed via multi-layer insulation (MLI) and ammonia radiator loops.</p>
      <p>To defend against orbital debris traveling at 7-8 km/s, modules use <strong>Whipple shields</strong>, spaced outer bumper layers that vaporize tiny projectiles on impact so energy dissipates harmlessly before reaching the inner pressure hull.</p>

      <h2>4. Undersea Laboratories: Ambient-Pressure Living</h2>
      <p>Anchored roughly 19 meters underwater off Key Largo, Florida, the Aquarius Reef Base operates at ambient ocean pressure (~2.5 atmospheres). Equalizing air pressure with surrounding seawater keeps water out of the open-floor "moon pool" entrance, enabling scientists and astronaut trainees to dive for hours daily without surfacing. Returning home requires a controlled ~16-hour decompression protocol to prevent nitrogen bubbles in the bloodstream.</p>

      <h2>5. How Extreme Design Improves Everyday Homes</h2>
      <p>Breakthroughs proven in extreme habitats routinely migrate into everyday buildings. Thermal-bridge-free envelopes developed for polar stations inform modern Passive House standards, while space-grade water reclamation and circadian LED systems now shape sustainable urban housing.</p>

      <div class="guide-ref-box">
        <h3>References & Further Reading</h3>
        <ul>
          <li>British Antarctic Survey (BAS), Halley VI Engineering Documentation.</li>
          <li>NASA, Environmental Control and Life Support System (ECLSS) Overview.</li>
          <li>Florida International University, Aquarius Reef Base Technical Reports.</li>
        </ul>
      </div>
    `
  },
  {
    slug: 'korean-housing-evolution',
    category: { ko: '한국 주거사', en: 'Korean Housing History' },
    readTime: { ko: '6분 읽기', en: '6 min read' },
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-06',
    heroImage: '/r2/houses/00540.webp',
    author: { ko: 'TellMyName 편집팀 (도시·주거 리서치)', en: 'TellMyName Editorial Studio (Urban Housing Research)' },
    title: {
      ko: '한국 주거 문화의 변천사: 전통 한옥과 도시형 한옥에서 아파트·스마트홈까지',
      en: 'How Korean Housing Evolved: From Traditional Hanok and Urban Courtyards to High-Rise Apartments'
    },
    summary: {
      ko: '불과 100년 만에 초가·한옥 중심 사회에서 세계에서 가장 높은 아파트 거주 비율을 기록하게 된 한국 주거 공간의 변화 과정과 특징을 짚어봅니다.',
      en: 'Tracing Korea’s rapid century-long transformation from courtyard Hanok homes to dense high-rise apartment complexes with modern radiant floor heating and smart infrastructure.'
    },
    koHtml: `
      <p>한국의 주거 문화는 세계 도시사에서도 손꼽힐 만큼 빠르고 압축적인 변화를 겪었습니다. 20세기 초까지만 해도 대부분 단독 한옥과 초가집에서 살았지만 오늘날 통계청 주택총조사 기준으로 한국 가구의 절반 이상이 아파트에 거주합니다. 이 변화는 단순히 건물 높이가 올라간 사건이 아니라, 난방 기술·가족 구조·도시 인프라가 함께 재편된 결과입니다.</p>

      <h2>1. 시대별 한국 주거 형태의 변천 요약</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>시기</th>
              <th>대표 주거 형태</th>
              <th>공간 구조 특징</th>
              <th>생활·설비 변화</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1920~1950년대</strong></td>
              <td>도시형 한옥 (개량 한옥)</td>
              <td>ㅁ자·ㄷ자 중정형, 유리문 도입</td>
              <td>상수도·전기 보급, 연탄 온돌 전환 시작</td>
            </tr>
            <tr>
              <td><strong>1960~1970년대</strong></td>
              <td>양옥 단독주택 · 초기 단지형 아파트</td>
              <td>마포·여의도·잠실 대단지 등장</td>
              <td>입식 부엌, 수세식 화장실, 중앙난방</td>
            </tr>
            <tr>
              <td><strong>1980~2000년대</strong></td>
              <td>고층 판상형·타워형 아파트</td>
              <td>남향 3베이·4베이, 지하 주차장 확대</td>
              <td>온수 온돌 보일러 표준화, 엘리베이터·단지 커뮤니티</td>
            </tr>
            <tr>
              <td><strong>2010년대~현재</strong></td>
              <td>스마트홈 · 복합 주거 · 1인 소형 주거</td>
              <td>가변형 벽체, 재택근무 알파룸</td>
              <td>IoT 에너지 제어, 전기차 충전, 무인 택배·보안</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. 1930년대 도시형 한옥: 전통과 근대의 타협점</h2>
      <p>일제강점기와 해방 전후 서울 인구가 급증하면서 대규모 필지를 잘게 쪼개 지은 <strong>도시형 한옥</strong>이 북촌·익선동·서촌 일대에 들어섰습니다. 좁은 대지에 채광과 환기를 확보하기 위해 마당을 가운데 두고 방을 둘러 배치하는 'ㅁ자'·'ㄷ자' 평면이 유행했고 대청마루에 유리 미닫이문을 달아 단열을 보완했습니다. 현대 관점에서 보면 고밀도 저층 주거의 매우 효율적인 프로토타입이었습니다.</p>

      <h2>3. 아파트의 폭발적 보급과 '한국식 온수 온돌'의 결합</h2>
      <p>서구에서 수입된 아파트가 한국에서 유독 빠르게 대중화된 결정적 이유는 <strong>바닥 난방(온돌)의 현대화</strong>입니다. 초기 아파트에는 라디에이터 방식이 시도되기도 했지만 좌식 문화에 익숙한 거주자들의 요구에 맞춰 콘크리트 슬래브 속에 온수 파이프를 매설하는 한국식 온수 온돌이 정착했습니다. 여기에 입식 부엌, 실내 욕실, 단지 내 학교·상가·놀이터가 결합되면서 아파트는 중산층 주거의 표준으로 자리 잡았습니다.</p>

      <h2>4. 3베이·4베이 평면과 채광 집착의 이유</h2>
      <p>한국 아파트 평면도에서 '남향'과 '4베이(거실과 방 3개가 전면 창에 나란히 배치된 구조)'가 높은 선호를 받는 배경에는 전통 한옥 시절부터 이어진 일조권 중시 문화가 있습니다. 겨울철 난방비를 줄이고 결로·곰팡이를 예방하는 데 충분한 햇빛과 맞통풍이 실질적인 효과를 발휘하기 때문입니다.</p>

      <h2>5. 앞으로 다가올 주거 공간: 1~2인 가구와 에너지 자립</h2>
      <p>최근 한국 주거 시장은 4인 가족 중심의 획일적 평면에서 벗어나고 있습니다. 1~2인 가구 비중이 60%를 넘어서면서 공간 효율을 높인 소형 오피스텔, 공유 주방·라운지를 갖춘 코리빙(Co-living), 제로에너지 건축물(ZEB) 기준을 적용한 친환경 단지가 빠르게 늘어나는 추세입니다.</p>

      <div class="guide-ref-box">
        <h3>참고 자료 및 출처</h3>
        <ul>
          <li>통계청, 인구주택총조사(거처의 종류별 가구 분포 추이).</li>
          <li>박철수, <em>아파트 공화국</em> 및 한국 근현대 주거사 연구 문헌.</li>
          <li>국토교통부, 제로에너지건축물(ZEB) 인증 및 공동주택 설계 기준.</li>
        </ul>
      </div>
    `,
    enHtml: `
      <p>South Korea experienced one of the fastest residential transformations in modern urban history. A century ago, most Koreans lived in single-story courtyard Hanok or thatched rural homes; today, more than half of all households live in high-rise apartments. This shift reflects more than vertical density, it represents a synchronized evolution of heating engineering, family structure, and urban planning.</p>

      <h2>1. Timeline of Korean Residential Evolution</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>Era</th>
              <th>Dominant Housing Type</th>
              <th>Spatial Characteristics</th>
              <th>Infrastructure Shifts</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1920s-1950s</strong></td>
              <td>Urban Improved Hanok</td>
              <td>Compact U/O-shaped courtyards, glass sliding doors</td>
              <td>Piped water, electricity, coal-briquette Ondol</td>
            </tr>
            <tr>
              <td><strong>1960s-1970s</strong></td>
              <td>Western-style houses & early complexes</td>
              <td>Master-planned districts (Mapo, Yeouido, Jamsil)</td>
              <td>Standing kitchens, flush toilets, central heating</td>
            </tr>
            <tr>
              <td><strong>1980s-2000s</strong></td>
              <td>High-rise slab & tower apartments</td>
              <td>South-facing 3-bay/4-bay layouts, underground parking</td>
              <td>Hydronic floor heating, elevators, shared amenities</td>
            </tr>
            <tr>
              <td><strong>2010s-Present</strong></td>
              <td>Smart complexes & co-living</td>
              <td>Flexible partitions, home-office alpha rooms</td>
              <td>IoT energy controls, EV charging, smart parcel lockers</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. The 1930s Urban Hanok: Bridging Tradition and Density</h2>
      <p>As Seoul's population surged in the early 20th century, builders subdivided large estates into compact <strong>Urban Hanok</strong> neighborhoods such as Bukchon and Ikseon-dong. Wrapping rooms around a tiny central courtyard preserved natural daylight and airflow on tight lots, while glass sliding panels enclosed the open wooden hall for better winter insulation.</p>

      <h2>3. Why High-Rise Apartments Dominated: Modern Hydronic Ondol</h2>
      <p>Although apartment living originated in Western cities, its explosive success in Korea hinged on adapting <strong>traditional Ondol floor heating</strong> to reinforced concrete. Embedding hot-water hydronic pipes inside concrete floor slabs allowed residents to enjoy warm floors alongside modern standing kitchens, indoor bathrooms, and integrated schools, parks, and transit inside self-contained complexes (<em>danji</em>).</p>

      <h2>4. South-Facing Layouts and Cross-Ventilation</h2>
      <p>Korean homebuyers place extraordinary value on south-facing orientation and "4-bay" floor plans (where the living room and three bedrooms line the sunny facade). This preference is rooted in practical thermodynamics: winter solar gain lowers heating bills, while front-to-back cross-ventilation helps prevent condensation and mold during humid monsoon months.</p>

      <h2>5. Emerging Trends: Small Households and Zero-Energy Buildings</h2>
      <p>With one- and two-person households now exceeding 60% of the national total, Korean residential design is diversifying beyond four-person family templates toward modular studio layouts, community-focused co-living spaces, and strict Zero-Energy Building (ZEB) thermal standards.</p>

      <div class="guide-ref-box">
        <h3>References & Further Reading</h3>
        <ul>
          <li>Statistics Korea (KOSTAT), Population and Housing Census Reports.</li>
          <li>Ministry of Land, Infrastructure and Transport (MOLIT), Zero-Energy Building Standards.</li>
        </ul>
      </div>
    `
  },
  {
    slug: 'korean-soul-food-culture',
    category: { ko: '식문화 · 미식 가이드', en: 'Food & Culinary Culture' },
    readTime: { ko: '6분 읽기', en: '6 min read' },
    publishedAt: '2026-11-22',
    updatedAt: '2026-12-06',
    heroImage: '/r2/foods/00078.webp',
    author: { ko: 'TellMyName 편집팀 (식문화 리서치)', en: 'TellMyName Editorial Studio (Culinary Research)' },
    title: {
      ko: '한국인의 식문화와 대표 음식 가이드: 국밥·찌개·분식의 역사와 영양 균형',
      en: 'Korean Comfort Food Guide: History, Flavor Science, and Nutritional Balance of Gukbap, Jjigae, and Street Classics'
    },
    summary: {
      ko: '발효 장류와 국물 문화가 어떻게 한국의 일상 식탁을 만들었는지, 국밥·찌개·분식·백반의 기원과 현명한 식단 조합법을 소개합니다.',
      en: 'Exploring how fermented pastes, broth traditions, and side-dish (banchan) architecture shaped everyday Korean meals, plus practical nutrition balance tips.'
    },
    koHtml: `
      <p>한국의 일상 식탁을 한 문장으로 요약하면 <strong>밥과 국물, 그리고 발효 반찬의 조화</strong>입니다. 바쁜 점심시간에 뚝배기 하나로 든든하게 해결하는 국밥부터, 여러 사람이 냄비를 사이에 두고 나누어 먹는 김치찌개, 학창 시절 골목 어귀에서 즐기던 떡볶이와 순대까지 한국인의 소울푸드에는 계절과 지역, 생활 속도의 흔적이 고스란히 배어 있습니다.</p>

      <h2>1. 한국 대표 일상식 4대 카테고리 비교</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>카테고리</th>
              <th>대표 메뉴</th>
              <th>조리·맛의 핵심</th>
              <th>평균 열량(1인분)</th>
              <th>영양 보완 팁</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>국밥·탕류</strong></td>
              <td>돼지국밥, 순대국, 설렁탕</td>
              <td>장시간 우린 사골·고기 육수 + 밥 말아 먹기</td>
              <td>550~750 kcal</td>
              <td>국물 섭취량을 줄이고 부추·깍두기·생양파 곁들이기</td>
            </tr>
            <tr>
              <td><strong>찌개·전골</strong></td>
              <td>김치찌개, 된장찌개, 순두부찌개</td>
              <td>발효 장류(된장·고추장)와 묵은지의 감칠맛</td>
              <td>450~650 kcal (밥 포함)</td>
              <td>두부·달걀·버섯을 추가해 단백질·식이섬유 보강</td>
            </tr>
            <tr>
              <td><strong>분식류</strong></td>
              <td>떡볶이, 김밥, 튀김, 라면</td>
              <td>빠른 조리, 탄수화물 + 매콤달콤한 양념</td>
              <td>500~800 kcal</td>
              <td>삶은 달걀·어묵·야채김밥으로 단백질·채소 균형 맞추기</td>
            </tr>
            <tr>
              <td><strong>백반·비빔밥</strong></td>
              <td>제육볶음 정식, 전주비빔밥</td>
              <td>나물·김치·구이 반찬과 밥의 동시 섭취</td>
              <td>600~780 kcal</td>
              <td>양념이 강한 메인 반찬은 쌈 채소와 함께 섭취</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. 국밥 문화: 장터에서 시작된 가장 효율적인 한 그릇</h2>
      <p>국밥은 조선 시대 오일장과 주막에서 길손들에게 빠르고 따뜻하게 식사를 내어주던 '장국밥'에서 뿌리를 찾을 수 있습니다. 부산의 돼지국밥, 전주의 콩나물국밥, 나주 곰탕처럼 지역마다 주재료와 육수 방식이 다릅니다. 뚝배기라는 도기 그릇은 열보존율이 높아 식사가 끝날 때까지 온기를 유지해 주며 소금·새우젓·다대기(양념장)를 먹는 사람이 직접 조절해 간을 맞춘다는 점이 특징입니다.</p>

      <h2>3. 발효 장류와 감칠맛의 과학</h2>
      <p>된장, 간장, 고추장, 김치는 단순한 양념을 넘어 한국 음식의 깊은 맛을 결정하는 핵심 발효 식품입니다. 콩 단백질이 발효 과정에서 아미노산(글루탐산 등)으로 분해되면서 천연 감칠맛을 만들어내며 김치의 젖산균 발효는 신선한 채소를 구하기 어려운 겨울철 비타민과 유산균 공급원 역할을 해 왔습니다.</p>

      <h2>4. 외식·배달 시대, 맛있게 먹으면서 나트륨 줄이는 실전 습관</h2>
      <ul>
        <li><strong>국물과 건더기 분리하기</strong>: 국밥이나 찌개 나트륨의 60~70%는 국물에 녹아 있습니다. 건더기 위주로 먹고 국물은 절반만 남겨도 나트륨 섭취를 크게 낮출 수 있습니다.</li>
        <li><strong>칼륨이 풍부한 반찬 곁들이기</strong>: 시금치 나물, 부추무침, 생양파, 오이, 방울토마토 등은 체내 나트륨 배출을 돕습니다.</li>
        <li><strong>탄수화물 편중 피하기</strong>: 떡볶이나 면 요리를 먹을 때는 삶은 달걀, 두부, 닭가슴살, 어묵 등 단백질 메뉴를 한 가지 이상 조합하면 식후 혈당 급등을 완화할 수 있습니다.</li>
      </ul>

      <div class="guide-ref-box">
        <h3>참고 자료 및 출처</h3>
        <ul>
          <li>식품의약품안전처(MFDS), 식품영양성분 데이터베이스 및 외식 영양성분 자료집.</li>
          <li>한식진흥원(Korean Food Promotion Institute), 지역별 향토음식 및 발효 식문화 아카이브.</li>
        </ul>
      </div>
    `,
    enHtml: `
      <p>Everyday Korean dining revolves around a simple, enduring architecture: steamed rice (<em>bap</em>), a hot broth or stew (<em>guk</em> or <em>jjigae</em>), and an assortment of fermented or seasoned side dishes (<em>banchan</em>). From a bubbling earthenware pot of pork soup at a bustling lunch counter to sweet-spicy rice cakes shared after school, Korean comfort food captures regional geography, fermentation science, and urban rhythm.</p>

      <h2>1. Four Pillars of Everyday Korean Meals</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Classic Dishes</th>
              <th>Culinary Core</th>
              <th>Typical Calories</th>
              <th>Nutrition Balance Tip</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Gukbap (Soup + Rice)</strong></td>
              <td>Dwaeji-gukbap, Seolleongtang, Sundae-guk</td>
              <td>Long-simmered bone/meat broth served piping hot</td>
              <td>550-750 kcal</td>
              <td>Focus on solids, leave half the broth, add chives/radish</td>
            </tr>
            <tr>
              <td><strong>Jjigae (Stews)</strong></td>
              <td>Kimchi-jjigae, Doenjang-jjigae, Sundubu</td>
              <td>Fermented soybean paste or aged kimchi umami</td>
              <td>450-650 kcal (w/ rice)</td>
              <td>Add tofu, eggs, or mushrooms for extra protein & fiber</td>
            </tr>
            <tr>
              <td><strong>Bunsik (Street / Snack)</strong></td>
              <td>Tteokbokki, Gimbap, Twigim, Ramyeon</td>
              <td>Fast preparation, bold sweet-spicy sauces</td>
              <td>500-800 kcal</td>
              <td>Pair rice cakes with boiled eggs or vegetable gimbap</td>
            </tr>
            <tr>
              <td><strong>Baekban & Bibimbap</strong></td>
              <td>Jeyuk-bokkeum set, Jeonju Bibimbap</td>
              <td>Balanced seasonal greens, protein, and rice</td>
              <td>600-780 kcal</td>
              <td>Wrap saucy meats in fresh lettuce or perilla leaves</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. Gukbap: Korea’s Original Fast, Warming Meal</h2>
      <p>Gukbap traces back to Joseon-era market taverns (<em>jumak</em>) where travelers needed a fast, restorative hot meal. Regional variants reflect local harvests: pork-bone broth in Busan, crisp bean-sprout broth in Jeonju, and clear beef brisket soup in Naju. Served in heat-retaining stoneware pots (<em>ttukbaegi</em>), most gukbap arrives lightly seasoned so diners customize salinity at the table with salted shrimp, sea salt, or chili paste.</p>

      <h2>3. The Science of Korean Fermentation</h2>
      <p>Doenjang (fermented soybean paste), ganjang (soy sauce), gochujang (chili paste), and kimchi form the flavor backbone of Korean cooking. During fermentation, enzymatic breakdown releases free amino acids like glutamate, creating deep, natural umami, while lactic acid fermentation in kimchi historically preserved winter vegetables and probiotics.</p>

      <h2>4. Practical Habits for Balanced Enjoyment</h2>
      <ul>
        <li><strong>Moderate broth consumption</strong>: Roughly 60-70% of sodium in soups and stews sits in the liquid. Enjoying the meat, tofu, and vegetables while leaving part of the broth noticeably reduces sodium intake.</li>
        <li><strong>Pair with potassium-rich sides</strong>: Fresh chives, spinach namul, raw onion, and cucumber help offset salty sauces.</li>
        <li><strong>Balance carb-heavy street snacks</strong>: Adding a boiled egg, tofu, or grilled protein alongside tteokbokki or noodles moderates post-meal glucose spikes.</li>
      </ul>

      <div class="guide-ref-box">
        <h3>References & Further Reading</h3>
        <ul>
          <li>Ministry of Food and Drug Safety (MFDS Korea), National Food Nutrition Database.</li>
          <li>Korean Food Promotion Institute, Regional Heritage & Fermentation Archive.</li>
        </ul>
      </div>
    `
  }
];
