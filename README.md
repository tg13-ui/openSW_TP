# 발자국 지도
부산 추천 코스를 저장하고, 실제로 다녀온 장소로 개인 지도를 채우는 대학 과제용 모바일 웹앱입니다. 로그인·백엔드·실시간 추천 API는 없습니다.

## 실행
Node.js 22 LTS 권장. 압축을 풀고 프로젝트 폴더에서 다음을 실행합니다.

```sh
npm install
npm run dev
npm test
npm run build
```
개발 서버 주소를 브라우저로 여세요. 같은 Wi-Fi의 휴대폰에서는 개발 서버가 출력하는 Network 주소를 사용할 수 있습니다(방화벽에서 허용하는 경우). 같은 브라우저라도 주소 또는 포트가 다르면 저장 공간이 다릅니다. 배경 지도 타일은 인터넷 연결이 필요하며 타일이 없어도 방문 영역과 통계는 작동합니다.

## 데이터 교체
- `src/data/places.json`: 장소 ID, 이름, `district`(구·군 코드 문자열), `area`, `lat`, `lng`, 설명(`note`).
- `src/data/routes.json`: `days`는 일차별 장소 ID 배열입니다. 장소 ID는 유일하게 관리하고, 코스 내 중복을 피하세요. 기존 기록이 참조하므로 장소 ID를 가급적 유지하세요.
- `src/data/districts.geojson`: 각 Feature에 `properties.code`와 `properties.name`을 넣습니다. 코드는 `places.json`의 `district`와 일치해야 합니다. 좌표 순서는 경도, 위도입니다. 기본 데이터는 직접 작성한 **시연용 간략 도형**으로 공식 경계가 아닙니다. 실제 경계 파일로 교체할 경우 README와 지도 설명에 데이터 출처 및 라이선스를 표시하세요.
- 여행 수는 완료된 여행을 세고, 장소와 구·군은 중복을 제거합니다. 완료 여행의 방문 장소를 모두 해제하면 그 여행은 진행 중으로 돌아갑니다.

## 오픈소스와 출처
- [React](https://github.com/facebook/react) (MIT): 화면과 상태 관리.
- [Vite](https://github.com/vitejs/vite) (MIT): 개발 서버 및 빌드.
- [Leaflet](https://github.com/Leaflet/Leaflet) (BSD-2-Clause): 지도, 장소 마커, 방문 영역.
- [OpenStreetMap](https://www.openstreetmap.org/copyright) (지도 데이터 ODbL): 배경 지도. 지도 하단에 제공자 표시가 있으며, [타일 이용 정책](https://operations.osmfoundation.org/policies/tiles/)에 따라 대량 다운로드·오프라인 타일 저장을 하지 않습니다.

## 시연과 협업
당일치기 코스를 저장 → 해운대와 광안리 체크 → 여행 완료 → 해운대구와 수영구만 색칠 → 통계에서 여행 1회·장소 2곳·구군 2곳과 첫 여행 배지 확인 → 새로고침 후 기록 유지 확인. GitHub에서는 추천 데이터·지도·기록 기능을 별도 이슈로 나누고 기능 브랜치별 PR과 팀원 리뷰를 남기세요. 이 ZIP에는 실제 GitHub 협업 이력이 포함되지 않습니다.
