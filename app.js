const places = [
  { id: 'gyeongbokgung', name: '경복궁', city: '서울', category: '문화 · 역사', emoji: '🏯', lat: 37.5796, lng: 126.977, area: 'seoul', province: 'seoul' },
  { id: 'bukchon', name: '북촌 한옥마을', city: '서울', category: '산책 · 문화', emoji: '🏘️', lat: 37.5826, lng: 126.983, area: 'seoul', province: 'seoul' },
  { id: 'gamcheon', name: '감천문화마을', city: '부산', category: '문화 · 명소', emoji: '🎨', lat: 35.0975, lng: 129.0106, area: 'busan', province: 'busan' },
  { id: 'haeundae', name: '해운대 해수욕장', city: '부산', category: '바다 · 산책', emoji: '🌊', lat: 35.1587, lng: 129.1604, area: 'busan', province: 'busan' },
  { id: 'seongsan', name: '성산일출봉', city: '제주', category: '자연 · 명소', emoji: '🌋', lat: 33.458, lng: 126.942, area: 'jeju', province: 'jeju' },
  { id: 'aewol', name: '애월 카페거리', city: '제주', category: '카페 · 바다', emoji: '☕', lat: 33.462, lng: 126.31, area: 'jeju', province: 'jeju' },
];

const destinationCatalog = [
  { id: 'gyeongbokgung', name: '경복궁', region: '서울', category: '역사 · 문화', theme: 'history', emoji: '🏯', address: '서울 종로구 사직로 161', hours: '09:00–18:00 · 화요일 휴궁', cost: '대인 3,000원', description: '조선 왕조의 법궁으로 근정전과 경회루를 둘러볼 수 있어요.', tip: '한복을 입으면 입장료가 무료예요.' },
  { id: 'bukchon', name: '북촌 한옥마을', region: '서울', category: '산책 · 문화', theme: 'history', emoji: '🏘️', address: '서울 종로구 북촌로 일대', hours: '주민 거주 지역 · 10:00–17:00 방문 권장', cost: '무료', description: '한옥 골목과 북악산 풍경이 이어지는 서울의 대표 산책 코스예요.', tip: '주민을 위해 조용히 관람해 주세요.' },
  { id: 'seongsu', name: '성수동 카페거리', region: '서울', category: '카페 · 산책', theme: 'cafe', emoji: '☕', address: '서울 성동구 연무장길 일대', hours: '매장별 상이 · 보통 11:00–21:00', cost: '매장별 상이', description: '옛 공장과 창고를 개조한 카페와 편집숍이 모여 있어요.', tip: '서울숲과 함께 둘러보면 좋아요.' },
  { id: 'jeonju-hanok', name: '전주 한옥마을', region: '전주', category: '역사 · 먹거리', theme: 'history', emoji: '🏯', address: '전북 전주시 완산구 기린대로 99', hours: '상시 개방 · 매장별 상이', cost: '무료', description: '한옥 골목과 전통문화, 전주 먹거리를 함께 즐길 수 있어요.', tip: '경기전과 오목대까지 걸어서 둘러보세요.' },
  { id: 'sokcho-beach', name: '속초해수욕장', region: '속초', category: '바다 · 산책', theme: 'sea', emoji: '🌊', address: '강원 속초시 해오름로 190', hours: '상시 개방', cost: '무료', description: '속초 시내와 가까워 바다 산책과 주변 먹거리를 함께 즐기기 좋아요.', tip: '일출 시간에 맞춰 방문해 보세요.' },
  { id: 'sokcho-market', name: '속초관광수산시장', region: '속초', category: '시장 · 먹거리', theme: 'food', emoji: '🍢', address: '강원 속초시 중앙로147번길 16', hours: '매장별 상이 · 보통 08:00–21:00', cost: '메뉴별 상이', description: '닭강정, 오징어순대 등 강원도 먹거리를 만날 수 있는 전통시장이에요.', tip: '주말에는 혼잡하니 오전 방문을 추천해요.' },
  { id: 'gamcheon', name: '감천문화마을', region: '부산', category: '문화 · 산책', theme: 'history', emoji: '🎨', address: '부산 사하구 감내2로 203', hours: '09:00–18:00', cost: '무료', description: '산비탈을 따라 알록달록한 집과 골목길이 이어지는 마을이에요.', tip: '골목길이 가파르니 편한 신발을 신으세요.' },
  { id: 'haeundae', name: '해운대해수욕장', region: '부산', category: '바다 · 산책', theme: 'sea', emoji: '🌊', address: '부산 해운대구 해운대해변로 264', hours: '상시 개방', cost: '무료', description: '넓은 백사장과 해변 산책로가 있는 부산 대표 해수욕장이에요.', tip: '동백섬 산책로를 이어 걸어보세요.' },
  { id: 'gwangalli', name: '광안리해수욕장', region: '부산', category: '바다 · 야경', theme: 'sea', emoji: '🌉', address: '부산 수영구 광안해변로 219', hours: '상시 개방', cost: '무료', description: '광안대교 야경과 해변 카페를 즐길 수 있는 바닷가예요.', tip: '해 질 무렵부터 야경까지 머물러 보세요.' },
  { id: 'gyeongju', name: '대릉원', region: '경주', category: '역사 · 문화', theme: 'history', emoji: '🏛️', address: '경북 경주시 황남동 31-1', hours: '09:00–22:00', cost: '무료', description: '신라 고분이 모여 있는 고분공원으로 황리단길과 가까워요.', tip: '천마총 내부 관람 시간도 확인해 보세요.' },
  { id: 'seongsan', name: '성산일출봉', region: '제주', category: '자연 · 명소', theme: 'nature', emoji: '🌋', address: '제주 서귀포시 성산읍 일출로 284-12', hours: '07:00–20:00 · 매월 첫째 월요일 휴관', cost: '성인 5,000원', description: '바다 위에 솟은 응회구와 정상에서 보는 전망이 유명해요.', tip: '정상까지 계단이 많아 여유 있게 올라가세요.' },
  { id: 'aewol', name: '애월 카페거리', region: '제주', category: '카페 · 바다', theme: 'cafe', emoji: '☕', address: '제주 제주시 애월읍 애월로 일대', hours: '매장별 상이', cost: '매장별 상이', description: '제주 서쪽 바다를 바라보며 카페와 해안 산책을 즐겨요.', tip: '한담해안산책로와 함께 방문해 보세요.' },
  { id: 'juknokwon', name: '죽녹원', region: '전남', category: '자연 · 산책', theme: 'nature', emoji: '🎋', address: '전남 담양군 담양읍 죽녹원로 119', hours: '09:00–18:00', cost: '성인 3,000원', description: '울창한 대나무 숲길을 따라 산책할 수 있는 담양 명소예요.', tip: '인근 관방제림까지 이어서 산책해 보세요.' },
];

const travelCourses = [
  { id: 'seoul-walk', name: '서울, 궁궐과 골목 산책', region: '서울', duration: 'day', days: 1, theme: 'history', emoji: '🏯', description: '궁궐의 고즈넉함과 한옥 골목, 카페를 하루에 담았어요.', stops: ['gyeongbokgung', 'bukchon', 'seongsu'], cost: '3만원대', tag: '역사 산책' },
  { id: 'seoul-weekend', name: '서울, 도심 속 주말 여행', region: '서울', duration: 'overnight', days: 2, theme: 'cafe', emoji: '☕', description: '궁궐과 골목을 둘러보고 서울의 밤까지 여유롭게 즐겨요.', stops: ['gyeongbokgung', 'bukchon', 'seongsu'], cost: '12만원대', tag: '감성 여행' },
  { id: 'jeonju-day', name: '전주, 한옥의 하루', region: '전주', duration: 'day', days: 1, theme: 'food', emoji: '🏘️', description: '한옥마을과 전주 먹거리 골목을 천천히 둘러봐요.', stops: ['jeonju-hanok'], cost: '5만원대', tag: '먹거리 여행' },
  { id: 'jeonju-weekend', name: '전주, 한옥에서 보내는 주말', region: '전주', duration: 'overnight', days: 2, theme: 'history', emoji: '🏘️', description: '한옥마을 산책과 전통 먹거리를 여유롭게 즐기는 일정이에요.', stops: ['jeonju-hanok'], cost: '13만원대', tag: '문화 여행' },
  { id: 'sokcho-day', name: '속초, 바다와 시장', region: '속초', duration: 'day', days: 1, theme: 'sea', emoji: '🌊', description: '푸른 바다를 걷고 시장에서 속초의 맛을 즐겨요.', stops: ['sokcho-beach', 'sokcho-market'], cost: '6만원대', tag: '바다 여행' },
  { id: 'sokcho-weekend', name: '속초, 파도 따라 쉬어 가기', region: '속초', duration: 'overnight', days: 2, theme: 'nature', emoji: '🌊', description: '해변과 설악산 자락을 이어 동해의 풍경을 만나요.', stops: ['sokcho-beach', 'sokcho-market'], cost: '14만원대', tag: '자연 여행' },
  { id: 'busan-day', name: '부산, 바다 한 바퀴', region: '부산', duration: 'day', days: 1, theme: 'sea', emoji: '🌉', description: '바다와 마을 풍경, 해변 산책을 하루 코스로 담았어요.', stops: ['gamcheon', 'haeundae', 'gwangalli'], cost: '7만원대', tag: '바다 여행' },
  { id: 'busan-night', name: '부산, 바다의 밤', region: '부산', duration: 'overnight', days: 2, theme: 'sea', emoji: '🌅', description: '감천 골목부터 해변 야경까지 부산의 매력을 느껴요.', stops: ['gamcheon', 'haeundae', 'gwangalli'], cost: '15만원대', tag: '바다 여행' },
  { id: 'gyeongju-day', name: '경주, 신라의 흔적 따라 걷기', region: '경주', duration: 'day', days: 1, theme: 'history', emoji: '🏛️', description: '대릉원과 황리단길을 걸으며 천년의 시간을 만나 보세요.', stops: ['gyeongju'], cost: '5만원대', tag: '역사 산책' },
  { id: 'gyeongju-history', name: '경주, 천년의 시간 여행', region: '경주', duration: 'overnight', days: 2, theme: 'history', emoji: '🏛️', description: '신라 유적과 황리단길을 여유롭게 둘러보는 코스예요.', stops: ['gyeongju'], cost: '12만원대', tag: '문화 여행' },
  { id: 'jeju-day', name: '제주, 동쪽 자연 산책', region: '제주', duration: 'day', days: 1, theme: 'nature', emoji: '🍊', description: '성산의 풍경과 애월 해안의 여유를 한 번에 느껴요.', stops: ['seongsan', 'aewol'], cost: '8만원대', tag: '자연 여행' },
  { id: 'jeju-green', name: '제주, 초록빛 쉼표', region: '제주', duration: 'overnight', days: 2, theme: 'nature', emoji: '🍊', description: '성산의 아침과 애월의 바다를 천천히 즐겨요.', stops: ['seongsan', 'aewol'], cost: '25만원대', tag: '자연 여행' },
];

const stampGroups = [
  { title: '여행', entries: [['첫 발도장', '♧'], ['여행 습관', '▣'], ['프로 여행러', '▱'], ['역마살', '☾'], ['1박 2일 마스터', '☾'], ['사계절 여행자', '♧']] },
  { title: '지역', entries: [['동네 탐험가', '⌖'], ['지역 수집가', '♙'], ['전국구', '◫'], ['국토 대장정', '⌁'], ['대동여지도', '▤'], ['세 도시 이야기', '♧'], ['팔도 유람', '⚑'], ['전국 일주', '◎'], ['완전 정복', '♛']] },
  { title: '장소', entries: [['명소 탐방가', '⌂'], ['맛집 헌터', '♨'], ['카페 순례자', '☕'], ['삼박자', '♧']] },
  { title: '테마', entries: [['바다 수집가', '≈'], ['역사 탐험가', '▤'], ['야경 사냥꾼', '☾'], ['섬 여행자', '⌁'], ['세계유산 순례', '◎']] },
  { title: '인증', entries: [['첫 인증', '◎'], ['현장 도장', '▣'], ['인증 수집가', '▧'], ['머무는 여행자', '♧'], ['우중 산책자', '☂']] },
];

let visits = {};
let regions = [];
let provinces = [];
let regionsById = {};
let provincesById = {};
let neighborhoods = {};
let maps = [];
let mapLevel = 'district';
let showFootprints = true;
let toastTimeout;
let courseOffset = 0;
let selectedScheduleDays = 1;
let selectedTransport = '자동차';
let selectedSchedulePlaces = [];
let selectedPhotoData = null;
let selectedPhotoSource = 'memory';
let cameraStream = null;
let boundaryData = null;
let mapBounds = null;

const mapOptions = { scrollWheelZoom: false, zoomControl: true };
const mapCenter = [36.1, 127.9];
const visitColors = ['#f9d8d2', '#f3a99e', '#e46d5d', '#b83226'];
const plannedFillColor = '#e8f1ff';
const plannedBorderColor = '#3478c8';
const districtAliases = {
  seoul: { 홍대: ['마포구'], 연남동: ['마포구'], 성수동: ['성동구'], 명동: ['중구'], 강남: ['강남구'], 이태원: ['용산구'], 잠실: ['송파구'], 북촌: ['종로구'] },
  busan: { 해운대: ['해운대구'], 광안리: ['수영구'], 서면: ['부산진구'], 남포동: ['중구'], 감천문화마을: ['사하구'] },
  daegu: { 동성로: ['중구'], 수성못: ['수성구'], 서문시장: ['중구'] },
  incheon: { 송도: ['연수구'], 차이나타운: ['중구'], 월미도: ['중구'] },
  gwangju: { 양림동: ['남구'], 충장로: ['동구'], 무등산: ['북구'] },
  daejeon: { 은행동: ['중구'], 대전역: ['동구'], 유성온천: ['유성구'], 성심당: ['중구'] },
  ulsan: { 태화강: ['중구'], 대왕암공원: ['동구'] },
  sejong: { 세종호수공원: ['세종시'] },
  gyeonggi: { 판교: ['성남시분당구'], 수원화성: ['수원시장안구', '수원시팔달구'], 에버랜드: ['용인시처인구'], 행주산성: ['고양시덕양구'] },
  gangwon: { 경포대: ['강릉시'], 안목해변: ['강릉시'], 낙산사: ['양양군'], 정동진: ['강릉시'] },
  chungbuk: { 수안보온천: ['충주시'], 법주사: ['보은군'] },
  chungnam: { 현충사: ['아산시'], 독립기념관: ['천안시동남구'], 꽃지해수욕장: ['태안군'] },
  jeonbuk: { 한옥마을: ['전주시완산구'], 변산반도: ['부안군'] },
  jeonnam: { 죽녹원: ['담양군'], 보성녹차밭: ['보성군'], 오동도: ['여수시'] },
  gyeongbuk: { 불국사: ['경주시'], 황리단길: ['경주시'], 호미곶: ['포항시남구'] },
  gyeongnam: { 통영동피랑: ['통영시'], 바람의언덕: ['거제시'], 진해: ['창원시진해구'] },
  jeju: { 성산일출봉: ['서귀포시'], 애월: ['제주시'], 함덕해수욕장: ['제주시'], 우도: ['제주시'] },
};

function createMap(id) {
  const map = L.map(id, mapOptions).setView(mapCenter, 6);
  maps.push({
    map,
    districtLayer: null,
    provinceLayer: null,
    districtsById: new Map(),
    provincesById: new Map(),
  });
  return map;
}

const homeMap = createMap('map');
const largeMap = createMap('map-large');

function getPlaces() {
  const customPlaces = Object.entries(visits)
    .filter(([id, visit]) => id.startsWith('custom-') && visit && typeof visit === 'object')
    .map(([id, visit]) => {
      const savedArea = visit.area;
      const legacyRegion = typeof savedArea === 'string' ? regionsById[savedArea] : null;
      const provinceId = legacyRegion ? legacyRegion.province : savedArea.province;
      const detail = legacyRegion ? legacyRegion.name : savedArea.detail;
      const province = provincesById[provinceId];
      const coordinates = province ? province.coordinates : mapCenter;
      const emoji = { '관광 명소': '📍', 맛집: '🍽️', 카페: '☕', 자연: '🌿', 기타: '📌' }[visit.category] || '📌';
      const areaLabel = province && detail === province.display_name ? province.display_name : province ? `${province.display_name} ${detail}` : detail;
      return {
        id, name: visit.name, city: areaLabel, category: visit.category, emoji,
        area: `${provinceId}:${detail}`, province: provinceId, photo: visit.photo,
        source: visit.source || 'memory',
        lat: coordinates[0], lng: coordinates[1],
      };
    });
  return [...places, ...customPlaces];
}

function getVisitDates(visit) {
  if (typeof visit === 'string') return [visit];
  if (visit && Array.isArray(visit.dates)) return visit.dates;
  return visit && visit.date ? [visit.date] : [];
}

function getVisitedPlaces() {
  return getPlaces().filter((place) => Boolean(visits[place.id]));
}

function normalizeMapName(value) {
  return String(value).replace(/\s+/g, '').toLocaleLowerCase('ko-KR');
}

function pointInRing(longitude, latitude, ring) {
  let inside = false;
  for (let index = 0, previous = ring.length - 1; index < ring.length; previous = index, index += 1) {
    const [currentLongitude, currentLatitude] = ring[index];
    const [previousLongitude, previousLatitude] = ring[previous];
    const crosses = (currentLatitude > latitude) !== (previousLatitude > latitude)
      && longitude < (previousLongitude - currentLongitude)
        * (latitude - currentLatitude) / (previousLatitude - currentLatitude) + currentLongitude;
    if (crosses) inside = !inside;
  }
  return inside;
}

function featureContainsPoint(feature, latitude, longitude) {
  const geometry = feature.geometry;
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  return polygons.some((polygon) => (
    pointInRing(longitude, latitude, polygon[0])
    && !polygon.slice(1).some((ring) => pointInRing(longitude, latitude, ring))
  ));
}

function getDistrictIdsForPlace(place) {
  if (!boundaryData) return [];
  const provinceDistricts = boundaryData.districts.features.filter(
    (feature) => feature.properties.provinceId === place.province,
  );
  const separator = place.area.indexOf(':');
  const detail = separator < 0 ? '' : place.area.slice(separator + 1);
  const normalizedDetail = normalizeMapName(detail);
  const province = provincesById[place.province];
  const provinceNames = province
    ? [province.name, province.display_name, province.id].map(normalizeMapName)
    : [];
  const isProvinceDetail = !detail || provinceNames.includes(normalizedDetail);

  if (detail && !isProvinceDetail) {
    const aliases = (districtAliases[place.province] && districtAliases[place.province][detail] || [])
      .map(normalizeMapName);
    const matches = provinceDistricts.filter((feature) => {
      const name = normalizeMapName(feature.properties.name);
      return name === normalizedDetail || name.startsWith(normalizedDetail) || aliases.includes(name);
    });
    if (matches.length) return matches.map((feature) => feature.properties.id);
  } else if (!detail && Number.isFinite(place.lat) && Number.isFinite(place.lng)) {
    const match = provinceDistricts.find((feature) => featureContainsPoint(feature, place.lat, place.lng));
    if (match) return [match.properties.id];
  }

  return provinceDistricts.map((feature) => feature.properties.id);
}

function getPlannedPlaces() {
  const selectedIds = new Set(selectedSchedulePlaces);
  const mapPlaces = getPlaces();
  return getSearchablePlaces()
    .filter((place) => selectedIds.has(place.id))
    .map((place) => {
      const savedPlace = mapPlaces.find((mapPlace) => mapPlace.id === place.id);
      if (savedPlace) return savedPlace;

      const regionName = normalizeMapName(place.region);
      const region = regions.find((item) => normalizeMapName(item.name).startsWith(regionName));
      const province = region
        ? provincesById[region.province]
        : provinces.find((item) => (
          normalizeMapName(item.display_name) === regionName
          || normalizeMapName(item.name) === regionName
        ));
      if (!province) return null;

      const addressName = normalizeMapName(place.address || '');
      const addressDistrict = boundaryData.districts.features.find((feature) => (
        feature.properties.provinceId === province.id
        && addressName.includes(normalizeMapName(feature.properties.name))
      ));
      if (addressDistrict) {
        return {
          area: `${province.id}:${addressDistrict.properties.name}`,
          province: province.id,
        };
      }
      const detail = region ? region.name : province.display_name;
      return { area: `${province.id}:${detail}`, province: province.id };
    })
    .filter(Boolean);
}

function getVisitCounts(getRegionIds) {
  const datesByRegion = new Map();
  getVisitedPlaces().forEach((place) => {
    const dates = getVisitDates(visits[place.id]);
    getRegionIds(place).forEach((regionId) => {
      if (!datesByRegion.has(regionId)) datesByRegion.set(regionId, new Set());
      dates.forEach((date) => datesByRegion.get(regionId).add(date));
    });
  });
  return new Map([...datesByRegion].map(([regionId, dates]) => [regionId, dates.size]));
}

function getVisitColor(count) {
  if (!count) return null;
  return visitColors[Math.min(count, visitColors.length) - 1];
}

function updateBoundaryTooltip(layer, visitCount, planned) {
  const province = provincesById[layer.feature.properties.provinceId];
  const name = province
    ? `${province.display_name} ${layer.feature.properties.name}`
    : layer.feature.properties.name;
  const details = [];
  if (visitCount) details.push(visitCount >= 4 ? '4회 이상 방문' : `${visitCount}회 방문`);
  if (planned) details.push('계획 장소');
  layer.setTooltipContent(details.length ? `${name} · ${details.join(' · ')}` : name);
}

function createBoundaryLayers(mapEntry) {
  const tooltip = (feature, layer) => {
    const province = provincesById[feature.properties.provinceId];
    const name = province ? `${province.display_name} ${feature.properties.name}` : feature.properties.name;
    layer.bindTooltip(name, { sticky: true });
  };
  mapEntry.districtLayer = L.geoJSON(boundaryData.districts, {
    style: { color: '#fff', weight: 1, fillColor: '#e8e4db', fillOpacity: 0.94 },
    onEachFeature: tooltip,
  });
  mapEntry.provinceLayer = L.geoJSON(boundaryData.provinces, {
    style: { color: '#fff', weight: 1.5, fillColor: '#e8e4db', fillOpacity: 0.94 },
    onEachFeature: tooltip,
  });
  mapEntry.districtLayer.eachLayer((layer) => {
    mapEntry.districtsById.set(layer.feature.properties.id, layer);
  });
  mapEntry.provinceLayer.eachLayer((layer) => {
    mapEntry.provincesById.set(layer.feature.properties.provinceId, layer);
  });
  if (!mapBounds) mapBounds = mapEntry.districtLayer.getBounds();
}

function fitMapToKorea(map) {
  if (mapBounds && mapBounds.isValid()) map.fitBounds(mapBounds, { padding: [12, 12] });
}

function getStats() {
  const visited = getVisitedPlaces();
  const uniqueDates = new Set(visited.flatMap((place) => getVisitDates(visits[place.id])));
  const uniqueRegions = new Set(visited.map((place) => place.area));
  const uniqueProvinces = new Set(visited.map((place) => place.province));
  return {
    places: visited.length,
    regions: uniqueRegions.size,
    provinces: uniqueProvinces.size,
    trips: uniqueDates.size,
    lp: visited.length * 10,
  };
}

function renderMap() {
  if (!boundaryData) return;
  const plannedPlaces = getPlannedPlaces();
  const plannedDistrictIds = new Set(plannedPlaces.flatMap(getDistrictIdsForPlace));
  const plannedProvinces = new Set(plannedPlaces.map((place) => place.province));
  const visitCountsByDistrict = getVisitCounts(getDistrictIdsForPlace);
  const visitCountsByProvince = getVisitCounts((place) => [place.province]);

  maps.forEach((mapEntry) => {
    if (!mapEntry.districtLayer) createBoundaryLayers(mapEntry);
    mapEntry.districtsById.forEach((layer, id) => {
      const visitCount = visitCountsByDistrict.get(id) || 0;
      const visited = showFootprints && visitCount > 0;
      const planned = plannedDistrictIds.has(id);
      updateBoundaryTooltip(layer, visitCount, planned);
      layer.setStyle({
        color: planned ? plannedBorderColor : '#fff',
        weight: planned ? 2 : 1,
        fillColor: visited ? getVisitColor(visitCount) : planned ? plannedFillColor : '#e8e4db',
        fillOpacity: 1,
      });
    });
    mapEntry.provincesById.forEach((layer, id) => {
      const visitCount = visitCountsByProvince.get(id) || 0;
      const visited = showFootprints && visitCount > 0;
      const planned = plannedProvinces.has(id);
      updateBoundaryTooltip(layer, visitCount, planned);
      layer.setStyle({
        color: planned ? plannedBorderColor : '#fff',
        weight: planned ? 2.5 : 1.5,
        fillColor: visited ? getVisitColor(visitCount) : planned ? plannedFillColor : '#e8e4db',
        fillOpacity: 1,
      });
    });
    const activeLayer = mapLevel === 'district' ? mapEntry.districtLayer : mapEntry.provinceLayer;
    const inactiveLayer = mapLevel === 'district' ? mapEntry.provinceLayer : mapEntry.districtLayer;
    if (mapEntry.map.hasLayer(inactiveLayer)) mapEntry.map.removeLayer(inactiveLayer);
    if (!mapEntry.map.hasLayer(activeLayer)) activeLayer.addTo(mapEntry.map);
  });

  const mapCount = mapLevel === 'province' ? visitCountsByProvince.size : visitCountsByDistrict.size;
  const mapTotal = mapLevel === 'province' ? boundaryData.provinces.features.length : boundaryData.districts.features.length;
  document.getElementById('map-level-label').textContent = mapLevel === 'province' ? '시·도' : '시·군·구';
  document.getElementById('map-region-count').textContent = `${mapCount}/${mapTotal}`;
  document.getElementById('map-progress').style.width = `${mapTotal ? Math.min(100, mapCount / mapTotal * 100) : 0}%`;
  document.getElementById('map-place-list').innerHTML = getVisitedPlaces().slice(0, 8).map((place) => `
    <div class="map-place-item"><span>${escapeHtml(place.emoji)}</span><div><strong>${escapeHtml(place.city)}</strong><small>${escapeHtml(place.name)}</small></div></div>
  `).join('') || '<p class="muted-copy">아직 찍은 발도장이 없어요.</p>';
}

function setMapLevel(level) {
  if (!['district', 'province'].includes(level)) return;
  mapLevel = level;
  document.querySelectorAll('[data-map-level]').forEach((button) => {
    const selected = button.dataset.mapLevel === level;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderMap();
}

function isStampEarned(stats, groupIndex, index) {
  return groupIndex === 0 && index < Math.min(stats.places, 6) || groupIndex > 0 && stats.regions >= groupIndex + index;
}

const totalStamps = stampGroups.reduce((count, group) => count + group.entries.length, 0);

function renderStats() {
  const stats = getStats();
  const earnedStamps = stampGroups.reduce((count, group, groupIndex) =>
    count + group.entries.filter((_, index) => isStampEarned(stats, groupIndex, index)).length, 0);
  const currentLP = stats.lp.toLocaleString('ko-KR');
  document.getElementById('summary-regions').textContent = `${stats.regions}곳`;
  document.getElementById('total-lp').textContent = `${currentLP} LP`;
  document.getElementById('season-lp').textContent = `${currentLP} LP`;
  document.getElementById('lp-next').textContent = `${Math.max(0, 460 - stats.lp).toLocaleString('ko-KR')} LP`;
  document.getElementById('province-count').innerHTML = `${stats.provinces}<small>/${provinces.length}</small>`;
  document.getElementById('trip-count').innerHTML = `${stats.trips}<small>번</small>`;
  document.getElementById('place-count').innerHTML = `${stats.places}<small>곳</small>`;
  document.getElementById('stamp-count').innerHTML = `${earnedStamps}<small>/${totalStamps}</small>`;
  const ladderLP = document.getElementById('ladder-lp');
  ladderLP.innerHTML = `${currentLP} <small>LP</small>`;
  document.getElementById('passport-tier').textContent = document.getElementById('ladder-tier').textContent.trim();
  document.getElementById('passport-lp').textContent = ladderLP.textContent.trim();
  document.getElementById('lp-place-count').textContent = stats.places;
  document.getElementById('lp-place-value').textContent = stats.lp;
  document.getElementById('passport-stamp-total').textContent = totalStamps;
  document.getElementById('passport-stamp-count').textContent = earnedStamps;
  document.getElementById('passport-regions').textContent = `${stats.regions}개 시·군·구`;
}

function renderRecentPlaces() {
  const recent = getVisitedPlaces().slice().reverse().slice(0, 6);
  const container = document.getElementById('recent-places');
  container.innerHTML = recent.length ? recent.map((place) => `
    <article class="recent-place">${place.photo
      ? `<img class="recent-place-photo" src="/uploads/${encodeURIComponent(place.photo)}" alt="${escapeHtml(place.name)} 여행 사진">`
      : `<span class="place-emoji">${escapeHtml(place.emoji)}</span>`}<span><strong>${escapeHtml(place.name)}</strong><small>${escapeHtml(place.city)} · ${escapeHtml(place.category)}</small></span></article>
  `).join('') : '<p class="empty-recent">아직 기록이 없어요. 첫 번째 여행 발도장을 남겨 보세요.</p>';
}

function renderStampGroups() {
  const stats = getStats();
  document.getElementById('stamp-groups').innerHTML = stampGroups.map((group, groupIndex) => `
    <section class="stamp-group"><h3>${group.title}</h3><div class="stamp-items">${group.entries.map(([name, icon], index) => {
      const earned = isStampEarned(stats, groupIndex, index);
      const progress = earned ? '받음' : `${(groupIndex === 0 ? index + 1 - stats.places : groupIndex + index - stats.regions)}${groupIndex === 0 ? "개 장소" : "개 지역"} 남음`;
      return `<article class="collection-item ${earned ? 'earned' : ''}"><span class="collection-seal">${icon}</span><strong>${name}</strong><small>${progress}</small></article>`;
    }).join('')}</div></section>
  `).join('');
}

function getSelectedFilter(group) {
  return document.querySelector(`[data-filter-group="${group}"].selected`)?.dataset.value || 'all';
}

function renderCourses() {
  const duration = getSelectedFilter('duration');
  const region = getSelectedFilter('region');
  const theme = getSelectedFilter('theme');
  const filtered = travelCourses.filter((course) =>
    course.duration === duration
    && (region === 'all' || course.region === region)
    && (theme === 'all' || course.theme === theme),
  );
  const count = document.getElementById('course-result-count');
  const grid = document.getElementById('recommendation-grid');
  count.textContent = `${filtered.length}개의 코스를 찾았어요. 원하는 코스를 골라 일정을 만들어 보세요.`;
  if (!filtered.length) {
    grid.innerHTML = '<p class="course-empty">선택한 조건에 맞는 코스가 없어요.<br>지역이나 테마를 바꿔 다시 찾아보세요.</p>';
    return;
  }
  const start = courseOffset % filtered.length;
  const visibleCourses = Array.from({ length: Math.min(3, filtered.length) }, (_, index) =>
    filtered[(start + index) % filtered.length],
  );
  grid.innerHTML = visibleCourses.map((course) => {
    const destinations = course.stops.map((id) => destinationCatalog.find((place) => place.id === id)).filter(Boolean);
    return `<article class="course-card">
      <div class="course-art"><span>${course.emoji}</span><small>${escapeHtml(course.tag)}</small></div>
      <div class="course-body">
        <div class="course-meta"><span>${escapeHtml(course.region)}</span><span>${course.days === 1 ? '당일치기' : `${course.days - 1}박 ${course.days}일`}</span><span>₩ ${escapeHtml(course.cost)}</span></div>
        <h3>${escapeHtml(course.name)}</h3><p>${escapeHtml(course.description)}</p>
        <div class="course-stops">${destinations.map((place) => `<span>${escapeHtml(place.name)}</span>`).join('')}</div>
        <button type="button" data-use-course="${escapeHtml(course.id)}">이 코스로 일정 짜기</button>
      </div>
    </article>`;
  }).join('');
  grid.querySelectorAll('[data-use-course]').forEach((button) => {
    button.addEventListener('click', () => useCourse(button.dataset.useCourse));
  });
}

function updateScheduleSelection() {
  document.getElementById('selected-place-count').textContent = `${selectedSchedulePlaces.length}곳 선택`;
  document.getElementById('schedule-result').innerHTML = '<p class="empty-state">장소가 변경되었어요.<br>일정 만들기를 눌러 새로 확인해 주세요.</p>';
  renderMap();
}

function renderScheduleOptions() {
  const container = document.getElementById('schedule-place-options');
  container.innerHTML = getSearchablePlaces().map((place) => `
    <label class="schedule-place-option">
      <input type="checkbox" value="${escapeHtml(place.id)}" ${selectedSchedulePlaces.includes(place.id) ? 'checked' : ''}>
      <span>${escapeHtml(place.emoji)}</span><span><strong>${escapeHtml(place.name)}</strong><small>${escapeHtml(place.region)} · ${escapeHtml(place.category)}</small></span>
    </label>
  `).join('');
  container.querySelectorAll('input').forEach((input) => {
    input.addEventListener('change', () => {
      if (input.checked && selectedSchedulePlaces.length >= 12) {
        input.checked = false;
        showToast('일정에는 최대 12곳까지 담을 수 있어요.');
        return;
      }
      selectedSchedulePlaces = [...container.querySelectorAll('input:checked')].map((checkbox) => checkbox.value);
      updateScheduleSelection();
    });
  });
  document.getElementById('selected-place-count').textContent = `${selectedSchedulePlaces.length}곳 선택`;
  renderMap();
}

function getDateLabel(dateString) {
  return new Date(`${dateString}T12:00:00`).toLocaleDateString('ko-KR', {
    month: 'long', day: 'numeric', weekday: 'short',
  });
}

const scheduleKey = 'baldogjang.schedule.v1';

function storeSchedule(plan) {
  try {
    if (plan) localStorage.setItem(scheduleKey, JSON.stringify(plan));
    else localStorage.removeItem(scheduleKey);
  } catch {
    showToast('브라우저 저장소에 일정을 반영하지 못했어요.');
  }
}

function restoreSchedule() {
  let plan;
  try { plan = JSON.parse(localStorage.getItem(scheduleKey)); } catch { return; }
  if (!plan || ![1, 2, 3].includes(plan.days) || !['자동차', '대중교통'].includes(plan.transport)
      || typeof plan.origin !== 'string' || !plan.origin.trim() || typeof plan.date !== 'string'
      || !/^\d{4}-\d{2}-\d{2}$/.test(plan.date) || !Array.isArray(plan.ids)) return;
  const available = new Set(getSearchablePlaces().map((place) => place.id));
  const ids = [...new Set(plan.ids.filter((id) => available.has(id)))].slice(0, 12);
  if (!ids.length) return;
  const dateInput = document.getElementById('schedule-date');
  dateInput.value = plan.date;
  if (!dateInput.value) { dateInput.value = localDateString(); return; }
  document.getElementById('schedule-origin').value = plan.origin;
  selectedScheduleDays = plan.days;
  selectedTransport = plan.transport;
  selectedSchedulePlaces = ids;
  document.querySelectorAll('[data-schedule-days]').forEach((button) => {
    button.classList.toggle('selected', Number(button.dataset.scheduleDays) === plan.days);
  });
  document.querySelectorAll('[data-transport]').forEach((button) => {
    button.classList.toggle('selected', button.dataset.transport === plan.transport);
  });
  buildSchedule(false);
}

function buildSchedule(save = true) {
  if (!selectedSchedulePlaces.length) {
    showToast('일정에 담을 장소를 하나 이상 선택해 주세요.');
    return false;
  }
  const date = document.getElementById('schedule-date').value;
  const origin = document.getElementById('schedule-origin').value.trim();
  if (!date || !origin) {
    showToast('출발 날짜와 출발지를 입력해 주세요.');
    return false;
  }
  const days = selectedScheduleDays;
  const selectedPlaces = selectedSchedulePlaces.map((id) => getSearchablePlaces().find((place) => place.id === id)).filter(Boolean);
  if (!selectedPlaces.length) return false;
  const perDay = Math.ceil(selectedPlaces.length / days);
  const groups = Array.from({ length: days }, (_, day) => selectedPlaces.slice(day * perDay, (day + 1) * perDay));
  const transport = selectedTransport === '자동차' ? '차로 이동' : '대중교통으로 이동';
  document.getElementById('schedule-result').innerHTML = `
    <div class="schedule-plan-summary"><strong>${escapeHtml(origin)} 출발</strong><span>${days === 1 ? '당일치기' : `${days - 1}박 ${days}일`} · ${escapeHtml(selectedTransport)}</span></div>
    ${groups.map((group, dayIndex) => {
      const dayDate = new Date(`${date}T12:00:00`);
      dayDate.setDate(dayDate.getDate() + dayIndex);
      const dateValue = `${dayDate.getFullYear()}-${String(dayDate.getMonth() + 1).padStart(2, '0')}-${String(dayDate.getDate()).padStart(2, '0')}`;
      return `<section class="schedule-day"><div class="schedule-day-heading"><strong>${dayIndex + 1}일 차</strong><small>${getDateLabel(dateValue)}</small></div>
        ${group.length ? group.map((place, stopIndex) => {
          const minutes = 9 * 60 + stopIndex * 110;
          const time = `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
          return `<div class="schedule-stop"><time>${time}</time><div><small>${stopIndex === 0 ? `${escapeHtml(origin)}에서 ${transport}` : '다음 장소로 이동'}</small><strong>${escapeHtml(place.name)}</strong><small>${escapeHtml(place.region)} · ${escapeHtml(place.category)} · 약 1시간</small></div></div>`;
        }).join('') : '<p class="schedule-free-day">근처에서 자유롭게 둘러보는 날</p>'}
      </section>`;
    }).join('')}
    <p class="schedule-disclaimer">장소별 운영 시간과 이동 시간은 방문 전에 한 번 더 확인해 주세요.</p>
  `;
  if (save) storeSchedule({ date, origin, days, transport: selectedTransport, ids: selectedPlaces.map((place) => place.id) });
  renderMap();
  return true;
}

function useCourse(courseId) {
  const course = travelCourses.find((item) => item.id === courseId);
  if (!course) return;
  selectedSchedulePlaces = course.stops.slice();
  selectedScheduleDays = course.days;
  const dateInput = document.getElementById('schedule-date');
  if (!dateInput.value) dateInput.value = localDateString();
  document.querySelectorAll('[data-schedule-days]').forEach((button) => {
    button.classList.toggle('selected', Number(button.dataset.scheduleDays) === course.days);
  });
  renderScheduleOptions();
  setPlannerTab('schedule');
  buildSchedule();
  showToast(`${course.name} 코스를 일정에 담았어요.`);
}

function setPlannerTab(tabName) {
  document.querySelectorAll('[data-planner-tab]').forEach((button) => {
    const selected = button.dataset.plannerTab === tabName;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  document.querySelectorAll('[data-planner-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.plannerPanel !== tabName;
  });
  if (tabName === 'schedule') renderScheduleOptions();
}

function getSearchablePlaces() {
  const customPlaces = Object.entries(visits)
    .filter(([id, visit]) => id.startsWith('custom-') && visit && typeof visit === 'object')
    .map(([id, visit]) => {
      const area = typeof visit.area === 'string' ? regionsById[visit.area] : null;
      const province = provincesById[area ? area.province : visit.area.province];
      const region = province ? province.display_name : '여행 기록';
      const detail = area ? area.name : visit.area.detail;
      return {
        id, name: visit.name, region, category: visit.category, theme: 'history', emoji: '📍',
        address: detail === region ? region : `${region} ${detail}`,
        hours: '운영 시간 정보 없음', cost: '장소별 상이',
        description: '내 여행 기록에 저장한 장소예요.',
        tip: '방문 전에 장소의 최신 정보를 확인해 주세요.',
      };
    });
  return [...destinationCatalog, ...customPlaces];
}

function renderPlaceSearch(query) {
  const results = document.getElementById('place-search-results');
  const normalizedQuery = query.trim().toLocaleLowerCase('ko-KR');
  if (!normalizedQuery) {
    results.innerHTML = '<p class="empty-state">궁금한 장소를 검색해 보세요. 발도장 여행지 목록에서 정보를 찾아드려요.</p>';
    return;
  }
  const matchedPlaces = getSearchablePlaces().filter((place) =>
    [place.name, place.region, place.category, place.address, place.description]
      .some((value) => value.toLocaleLowerCase('ko-KR').includes(normalizedQuery)),
  );
  if (!matchedPlaces.length) {
    results.innerHTML = `<p class="empty-state">‘${escapeHtml(query.trim())}’ 검색 결과가 없어요.<br>경복궁, 해운대, 성산일출봉처럼 여행지 목록에 있는 이름으로 검색해 보세요.</p>`;
    return;
  }
  results.innerHTML = matchedPlaces.map((place) => `
    <article class="place-info-card">
      <span class="place-info-icon">${escapeHtml(place.emoji)}</span>
      <div class="place-info-main"><span>${escapeHtml(place.region)} · ${escapeHtml(place.category)}</span><h3>${escapeHtml(place.name)}</h3><p>${escapeHtml(place.description)}</p></div>
      <div class="place-info-details">
        <span><strong>주소</strong>${escapeHtml(place.address)}</span>
        <span><strong>운영 시간</strong>${escapeHtml(place.hours)}</span>
        <span><strong>이용 요금</strong>${escapeHtml(place.cost)}</span>
        <span><strong>여행 팁</strong>${escapeHtml(place.tip)}</span>
      </div>
      <button type="button" data-add-place="${escapeHtml(place.id)}">일정에 담기</button>
    </article>
  `).join('');
  results.querySelectorAll('[data-add-place]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!selectedSchedulePlaces.includes(button.dataset.addPlace)) {
        if (selectedSchedulePlaces.length >= 12) {
          showToast('일정에는 최대 12곳까지 담을 수 있어요.');
          return;
        }
        selectedSchedulePlaces.push(button.dataset.addPlace);
      }
      renderScheduleOptions();
      setPlannerTab('schedule');
      updateScheduleSelection();
      showToast('장소를 일정에 담았어요.');
    });
  });
}

function render() {
  renderStats();
  renderMap();
  renderRecentPlaces();
  renderStampGroups();
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2400);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function openPage(pageId) {
  const page = document.querySelector(`[data-page="${pageId}"]`);
  if (!page) return;
  document.querySelectorAll('.page').forEach((item) => item.classList.toggle('active', item === page));
  document.querySelectorAll('[data-page-link]').forEach((link) => {
    link.classList.toggle('active', link.dataset.pageLink === pageId);
  });
  if (location.hash !== `#${pageId}`) history.replaceState(null, '', `#${pageId}`);
  if (pageId === 'map-page') {
    setTimeout(() => {
      largeMap.invalidateSize();
      fitMapToKorea(largeMap);
    }, 80);
  } else if (pageId === 'home') {
    setTimeout(() => {
      homeMap.invalidateSize();
      fitMapToKorea(homeMap);
    }, 80);
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function initializeNavigation() {
  document.querySelectorAll('[data-page-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      openPage(link.dataset.pageLink);
    });
  });
  document.querySelectorAll('[data-open-page]').forEach((button) => {
    button.addEventListener('click', () => openPage(button.dataset.openPage));
  });
  const initialPage = document.querySelector(`[data-page="${location.hash.slice(1)}"]`);
  if (initialPage) openPage(initialPage.dataset.page);
}

function localDateString(date = new Date()) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function addDateField(value) {
  const container = document.getElementById('trip-dates');
  const row = document.createElement('div');
  row.className = 'date-row';
  const input = document.createElement('input');
  input.type = 'date';
  input.className = 'date-field';
  input.required = true;
  input.value = value;
  input.setAttribute('aria-label', `방문 날짜 ${container.children.length + 1}`);
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'remove-date-button';
  remove.textContent = '삭제';
  remove.setAttribute('aria-label', '방문 날짜 삭제');
  remove.addEventListener('click', () => {
    row.remove();
    updateDateRemoveButtons();
  });
  row.append(input, remove);
  container.append(row);
  updateDateRemoveButtons();
}

function updateDateRemoveButtons() {
  const rows = [...document.querySelectorAll('#trip-dates .date-row')];
  rows.forEach((row, index) => {
    row.querySelector('.date-field').setAttribute('aria-label', `방문 날짜 ${index + 1}`);
    row.querySelector('.remove-date-button').hidden = rows.length === 1;
  });
}

function setDefaultTripDates() {
  const container = document.getElementById('trip-dates');
  container.replaceChildren();
  addDateField(localDateString());
}

function addNextTripDate() {
  const inputs = [...document.querySelectorAll('#trip-dates .date-field')];
  if (inputs.length >= 30) {
    showToast('방문 날짜는 최대 30일까지 추가할 수 있어요.');
    return;
  }
  const lastDate = inputs[inputs.length - 1].value || localDateString();
  const [year, month, day] = lastDate.split('-').map(Number);
  addDateField(new Date(Date.UTC(year, month - 1, day + 1)).toISOString().slice(0, 10));
}

function renderProvinceOptions() {
  const select = document.getElementById('province-select');
  select.innerHTML = `<option value="">큰 지역을 선택해 주세요</option>${provinces.map((province) =>
    `<option value="${escapeHtml(province.id)}">${escapeHtml(province.name)}</option>`
  ).join('')}`;
}

function updateProvinceSelection() {
  const provinceId = document.getElementById('province-select').value;
  const search = document.getElementById('region-filter');
  search.value = '';
  search.disabled = !provinceId;
  search.placeholder = provinceId ? '예: 홍대, 연남동, 성수동' : '큰 지역을 먼저 선택하세요';
  document.getElementById('trip-area').value = '';
  hideRegionResults();
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('사진 파일을 읽지 못했어요.'));
    reader.readAsDataURL(blob);
  });
}

function canvasToBlob(canvas, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('사진을 변환하지 못했어요.'));
    }, 'image/jpeg', quality);
  });
}

async function compressPhoto(file) {
  if (!file || !file.type.startsWith('image/')) {
    throw new Error('이미지 파일을 선택해 주세요.');
  }
  if (file.size > 20 * 1024 * 1024) {
    throw new Error('원본 사진은 20MB 이하만 선택할 수 있어요.');
  }
  let image;
  let revokeUrl;
  if (typeof createImageBitmap === 'function') {
    image = await createImageBitmap(file);
  } else {
    image = await new Promise((resolve, reject) => {
      const objectUrl = URL.createObjectURL(file);
      revokeUrl = () => URL.revokeObjectURL(objectUrl);
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => {
        revokeUrl();
        reject(new Error('사진을 열지 못했어요.'));
      };
      element.src = objectUrl;
    });
  }
  try {
    const scale = Math.min(1, 1600 / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('사진을 변환하지 못했어요.');
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    let blob;
    for (const quality of [0.86, 0.76, 0.66, 0.56]) {
      blob = await canvasToBlob(canvas, quality);
      if (blob.size <= 4 * 1024 * 1024) break;
    }
    if (!blob || blob.size > 4 * 1024 * 1024) {
      throw new Error('사진 용량을 줄이지 못했어요. 더 작은 사진을 선택해 주세요.');
    }
    return await blobToDataUrl(blob);
  } finally {
    if (typeof image.close === 'function') image.close();
    if (revokeUrl) revokeUrl();
  }
}

async function selectPhoto(file, source) {
  selectedPhotoData = await compressPhoto(file);
  selectedPhotoSource = source;
  document.getElementById('trip-photo-preview').src = selectedPhotoData;
  document.getElementById('trip-photo-name').textContent = file.name || '현장 사진';
  document.getElementById('trip-photo-preview-container').hidden = false;
}

function clearSelectedPhoto() {
  selectedPhotoData = null;
  selectedPhotoSource = 'memory';
  document.getElementById('trip-photo-preview').removeAttribute('src');
  document.getElementById('trip-photo-preview-container').hidden = true;
}

function openTripDialog(source, keepPhoto = false) {
  if (!keepPhoto) {
    clearSelectedPhoto();
    selectedPhotoSource = source;
  } else {
    selectedPhotoSource = source;
  }
  setDefaultTripDates();
  document.getElementById('trip-dialog').showModal();
}

function stopCameraStream() {
  if (cameraStream) {
    cameraStream.getTracks().forEach((track) => track.stop());
    cameraStream = null;
  }
  document.getElementById('camera-video').srcObject = null;
}

async function startCamera() {
  const video = document.getElementById('camera-video');
  const placeholder = document.getElementById('camera-placeholder');
  const status = document.getElementById('camera-status');
  const capture = document.getElementById('capture-photo');
  capture.disabled = true;
  video.hidden = true;
  placeholder.hidden = false;
  placeholder.textContent = '카메라 권한을 확인하고 있어요.';
  status.textContent = '카메라를 준비하고 있습니다.';
  stopCameraStream();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    placeholder.textContent = '이 브라우저에서는 카메라를 사용할 수 없어요. 앨범에서 사진을 선택해 주세요.';
    status.textContent = '카메라는 HTTPS 또는 localhost 환경에서 사용할 수 있어요.';
    return;
  }
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: 'environment' } },
    });
    if (!document.getElementById('camera-dialog').open) {
      stopCameraStream();
      return;
    }
    video.srcObject = cameraStream;
    video.hidden = false;
    placeholder.hidden = true;
    await video.play();
    capture.disabled = false;
    status.textContent = '촬영할 장소를 화면에 맞춰 주세요.';
  } catch (error) {
    stopCameraStream();
    placeholder.textContent = '카메라에 연결하지 못했어요. 권한을 확인하거나 앨범에서 사진을 선택해 주세요.';
    status.textContent = error.name === 'NotAllowedError'
      ? '브라우저 설정에서 카메라 권한을 허용해 주세요.'
      : '카메라를 사용할 수 없어도 앨범에서 사진을 선택할 수 있어요.';
  }
}

function hideRegionResults() {
  const search = document.getElementById('region-filter');
  document.getElementById('region-results').hidden = true;
  search.setAttribute('aria-expanded', 'false');
}

function renderRegionResults(filter) {
  const results = document.getElementById('region-results');
  const provinceId = document.getElementById('province-select').value;
  const query = filter.trim().toLocaleLowerCase('ko-KR');
  if (!query || !provinceId) {
    hideRegionResults();
    results.innerHTML = '';
    return;
  }
  const availableDetails = [
    ...regions.filter((region) => region.province === provinceId).map((region) => region.name),
    ...(neighborhoods[provinceId] || []),
  ];
  const matchingRegions = [...new Set(availableDetails)].filter((name) => name.toLocaleLowerCase('ko-KR').includes(query));
  results.innerHTML = matchingRegions.length
    ? matchingRegions.map((name) => `<button class="region-option" type="button" role="option" aria-selected="false" data-region-name="${escapeHtml(name)}">${escapeHtml(name)}</button>`).join('')
    : '<p class="region-no-results">일치하는 지역이 없어요.</p>';
  results.hidden = false;
  document.getElementById('region-filter').setAttribute('aria-expanded', 'true');
  results.querySelectorAll('.region-option').forEach((option) => {
    option.addEventListener('click', () => {
      document.getElementById('region-filter').value = option.dataset.regionName;
      document.getElementById('trip-area').value = option.dataset.regionName;
      hideRegionResults();
    });
  });
}

async function createTrip(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const province = document.getElementById('province-select').value;
  const detail = document.getElementById('trip-area').value;
  if (!province || !detail) {
    showToast('큰 지역과 검색 결과의 세부 지역을 선택해 주세요.');
    document.getElementById('region-filter').focus();
    return;
  }
  const dates = [...document.querySelectorAll('#trip-dates .date-field')].map((input) => input.value).sort();
  if (new Set(dates).size !== dates.length) {
    showToast('방문 날짜가 중복되지 않도록 선택해 주세요.');
    return;
  }
  const saveButton = document.getElementById('save-trip');
  saveButton.disabled = true;
  try {
    const response = await fetch('/api/trips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.elements.namedItem('name').value.trim(),
        area: { province, detail },
        category: form.elements.namedItem('category').value,
        dates,
        source: selectedPhotoData ? selectedPhotoSource : 'memory',
        ...(selectedPhotoData ? { photo: selectedPhotoData } : {}),
      }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || '여행 기록을 저장하지 못했어요.');
    visits = result.visits;
    closeTripDialog();
    render();
    showToast('새 여행 발도장을 찍었어요!');
  } catch (error) {
    showToast(error.message);
  } finally {
    saveButton.disabled = false;
  }
}

function closeTripDialog() {
  const form = document.getElementById('trip-form');
  form.reset();
  clearSelectedPhoto();
  document.getElementById('trip-dates').replaceChildren();
  document.getElementById('province-select').value = '';
  updateProvinceSelection();
  document.getElementById('trip-area').value = '';
  hideRegionResults();
  if (document.getElementById('trip-dialog').open) document.getElementById('trip-dialog').close();
}

async function removeVisit(placeId) {
  try {
    const response = await fetch('/api/visits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ place_id: placeId, visited: false }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || '기록을 삭제하지 못했어요.');
    visits = result.visits;
    render();
  } catch (error) {
    showToast(error.message);
  }
}

document.querySelectorAll('.open-stamp').forEach((button) => {
  button.addEventListener('click', () => document.getElementById('stamp-dialog').showModal());
});
document.getElementById('open-profile').addEventListener('click', () => {
  document.getElementById('profile-dialog').showModal();
});
document.querySelectorAll('.dialog-close').forEach((button) => {
  if (!button.classList.contains('trip-close')) {
    button.addEventListener('click', () => button.closest('dialog').close());
  }
});
document.querySelectorAll('.stamp-method').forEach((button) => {
  button.addEventListener('click', () => {
    const method = button.dataset.method;
    document.getElementById('stamp-dialog').close();
    if (method === 'plan') {
      openPage('trips-page');
      showToast('가고 싶은 여행지를 둘러보세요.');
      return;
    }
    if (method === 'onsite') {
      clearSelectedPhoto();
      selectedPhotoSource = 'onsite';
      document.getElementById('camera-dialog').showModal();
      startCamera();
      return;
    }
    if (method === 'gallery') {
      clearSelectedPhoto();
      selectedPhotoSource = 'gallery';
      const picker = document.getElementById('gallery-file-picker');
      picker.value = '';
      picker.click();
      return;
    }
    openTripDialog('memory');
    showToast('여행 기록을 시작해요.');
  });
});
document.getElementById('camera-dialog').addEventListener('close', stopCameraStream);
document.getElementById('trip-dialog').addEventListener('close', clearSelectedPhoto);
document.getElementById('camera-gallery').addEventListener('click', () => {
  document.getElementById('camera-dialog').close();
  const picker = document.getElementById('gallery-file-picker');
  picker.value = '';
  picker.click();
});
document.getElementById('gallery-file-picker').addEventListener('change', async (event) => {
  const [file] = event.currentTarget.files;
  if (!file) return;
  try {
    await selectPhoto(file, 'gallery');
    openTripDialog('gallery', true);
  } catch (error) {
    showToast(error.message);
  }
});
document.getElementById('capture-photo').addEventListener('click', async () => {
  const video = document.getElementById('camera-video');
  const status = document.getElementById('camera-status');
  if (!video.videoWidth || !video.videoHeight) {
    status.textContent = '카메라 화면이 준비될 때까지 잠시 기다려 주세요.';
    return;
  }
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const context = canvas.getContext('2d');
  if (!context) {
    status.textContent = '사진 촬영을 준비하지 못했어요.';
    return;
  }
  context.drawImage(video, 0, 0, canvas.width, canvas.height);
  try {
    const blob = await canvasToBlob(canvas, 0.9);
    const photo = new File([blob], `onsite-${Date.now()}.jpg`, { type: 'image/jpeg' });
    await selectPhoto(photo, 'onsite');
    const cameraDialog = document.getElementById('camera-dialog');
    if (!cameraDialog.open) {
      clearSelectedPhoto();
      return;
    }
    cameraDialog.close();
    openTripDialog('onsite', true);
  } catch (error) {
    status.textContent = error.message;
  }
});
document.getElementById('remove-trip-photo').addEventListener('click', () => {
  clearSelectedPhoto();
  showToast('사진을 기록에서 제외했어요.');
});
document.getElementById('trip-form').addEventListener('submit', createTrip);
document.getElementById('add-date').addEventListener('click', addNextTripDate);
document.getElementById('cancel-trip').addEventListener('click', closeTripDialog);
document.querySelector('.trip-close').addEventListener('click', closeTripDialog);
document.getElementById('province-select').addEventListener('change', updateProvinceSelection);
document.getElementById('region-filter').addEventListener('input', (event) => {
  document.getElementById('trip-area').value = '';
  renderRegionResults(event.currentTarget.value);
});
document.getElementById('region-filter').addEventListener('keydown', (event) => {
  const firstOption = document.querySelector('.region-option');
  if (event.key === 'Enter' && firstOption) {
    event.preventDefault();
    firstOption.click();
  } else if (event.key === 'Escape') hideRegionResults();
});
document.getElementById('play-route').addEventListener('click', () => {
  const visited = getVisitedPlaces();
  if (visited.length > 1) {
    const bounds = L.latLngBounds(visited.map((place) => [place.lat, place.lng]));
    homeMap.fitBounds(bounds.pad(0.35), { maxZoom: 8 });
  } else {
    fitMapToKorea(homeMap);
  }
  showToast('나의 여행 발자취를 지도에서 확인해 보세요.');
});
document.getElementById('show-all-places').addEventListener('click', () => {
  fitMapToKorea(largeMap);
});
document.getElementById('toggle-footprints').addEventListener('click', (event) => {
  showFootprints = !showFootprints;
  event.currentTarget.classList.toggle('active', showFootprints);
  event.currentTarget.setAttribute('aria-pressed', String(showFootprints));
  renderMap();
});
document.getElementById('edit-profile').addEventListener('click', () => showToast('프로필 설정은 준비 중이에요.'));
document.querySelectorAll('[data-filter-group]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll(`[data-filter-group="${button.dataset.filterGroup}"]`).forEach((item) => {
      item.classList.toggle('selected', item === button);
    });
    courseOffset = 0;
    renderCourses();
  });
});
document.querySelectorAll('.segmented-control').forEach((group) => {
  group.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      group.querySelectorAll('button').forEach((item) => item.classList.remove('selected'));
      button.classList.add('selected');
      if (button.dataset.transport) selectedTransport = button.dataset.transport;
      if (button.dataset.mapLevel) setMapLevel(button.dataset.mapLevel);
    });
  });
});
document.querySelectorAll('[data-planner-tab]').forEach((button) => {
  button.addEventListener('click', () => {
    setPlannerTab(button.dataset.plannerTab);
  });
  button.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const tabs = [...document.querySelectorAll('[data-planner-tab]')];
    const currentIndex = tabs.indexOf(button);
    const nextIndex = (currentIndex + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    tabs[nextIndex].focus();
    setPlannerTab(tabs[nextIndex].dataset.plannerTab);
  });
});
document.querySelectorAll('[data-schedule-days]').forEach((button) => {
  button.addEventListener('click', () => {
    selectedScheduleDays = Number(button.dataset.scheduleDays);
    document.querySelectorAll('[data-schedule-days]').forEach((item) => {
      item.classList.toggle('selected', item === button);
    });
    updateScheduleSelection();
  });
});
document.getElementById('schedule-form').addEventListener('submit', (event) => {
  event.preventDefault();
  buildSchedule();
});
document.getElementById('clear-schedule').addEventListener('click', () => {
  selectedSchedulePlaces = [];
  storeSchedule(null);
  renderMap();
  renderScheduleOptions();
  document.getElementById('schedule-result').innerHTML = '<p class="empty-state">왼쪽에서 장소를 선택하고<br>일정 만들기를 눌러 주세요.</p>';
});
document.getElementById('refresh-courses').addEventListener('click', () => {
  const duration = getSelectedFilter('duration');
  const region = getSelectedFilter('region');
  const theme = getSelectedFilter('theme');
  const count = travelCourses.filter((course) =>
    course.duration === duration
    && (region === 'all' || course.region === region)
    && (theme === 'all' || course.theme === theme),
  ).length;
  if (count > 1) courseOffset = (courseOffset + 1) % count;
  renderCourses();
});
document.getElementById('place-search-form').addEventListener('submit', (event) => {
  event.preventDefault();
  renderPlaceSearch(document.getElementById('place-search').value);
});
document.querySelectorAll('[data-place-query]').forEach((button) => {
  button.addEventListener('click', () => {
    const search = document.getElementById('place-search');
    search.value = button.dataset.placeQuery;
    renderPlaceSearch(search.value);
    search.focus();
  });
});

initializeNavigation();
setPlannerTab('recommendations');
document.getElementById('schedule-date').value = localDateString();
renderCourses();
renderScheduleOptions();
renderPlaceSearch('');

Promise.all([
  fetch('/api/state').then(async (response) => {
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || '여행 기록을 불러오지 못했어요.');
    return result;
  }),
  fetch('/data/korea-boundaries.json').then(async (response) => {
    const result = await response.json();
    if (!response.ok) throw new Error('행정 경계 지도를 불러오지 못했어요.');
    if (
      !result.districts || !Array.isArray(result.districts.features)
      || !result.provinces || !Array.isArray(result.provinces.features)
    ) {
      throw new Error('행정 경계 지도 데이터 형식이 올바르지 않습니다.');
    }
    return result;
  }),
])
  .then(([state, boundaries]) => {
    visits = state.visits;
    regions = state.regions;
    provinces = state.provinces;
    neighborhoods = state.neighborhoods;
    boundaryData = boundaries;
    regionsById = Object.fromEntries(regions.map((region) => [region.id, region]));
    provincesById = Object.fromEntries(provinces.map((province) => [province.id, province]));
    renderProvinceOptions();
    restoreSchedule();
    renderScheduleOptions();
    render();
    if (document.getElementById('map-page').classList.contains('active')) {
      largeMap.invalidateSize();
      fitMapToKorea(largeMap);
    } else if (document.getElementById('home').classList.contains('active')) {
      homeMap.invalidateSize();
      fitMapToKorea(homeMap);
    }
  })
  .catch((error) => showToast(error.message));

render();
