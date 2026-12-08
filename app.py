import base64
import binascii
import json
import os
import re
import uuid
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parent
DATA_FILE = ROOT / "travel_data.json"
PHOTO_DIR = ROOT / "uploads"
MAX_PHOTO_BYTES = 4 * 1024 * 1024
MAX_TRIP_REQUEST_BYTES = 6 * 1024 * 1024
PLACES = {
    "gyeongbokgung",
    "bukchon",
    "gamcheon",
    "haeundae",
    "seongsan",
    "aewol",
}
PROVINCES = [
    {"id": "seoul", "name": "서울특별시", "coordinates": [37.5665, 126.978], "regions": ["서울"]},
    {"id": "busan", "name": "부산광역시", "coordinates": [35.1796, 129.0756], "regions": ["부산", "기장군"]},
    {"id": "daegu", "name": "대구광역시", "coordinates": [35.8714, 128.6014], "regions": ["대구", "군위군", "달성군"]},
    {"id": "incheon", "name": "인천광역시", "coordinates": [37.4563, 126.7052], "regions": ["인천", "강화군", "옹진군"]},
    {"id": "gwangju", "name": "광주광역시", "coordinates": [35.1595, 126.8526], "regions": ["광주"]},
    {"id": "daejeon", "name": "대전광역시", "coordinates": [36.3504, 127.3845], "regions": ["대전"]},
    {"id": "ulsan", "name": "울산광역시", "coordinates": [35.5384, 129.3114], "regions": ["울산", "울주군"]},
    {"id": "sejong", "name": "세종특별자치시", "coordinates": [36.48, 127.289], "regions": ["세종"]},
    {
        "id": "gyeonggi", "name": "경기도", "coordinates": [37.275, 127.009],
        "regions": [
            "수원시", "성남시", "의정부시", "안양시", "부천시", "광명시", "평택시", "동두천시",
            "안산시", "고양시", "과천시", "구리시", "남양주시", "오산시", "시흥시", "군포시",
            "의왕시", "하남시", "용인시", "파주시", "이천시", "안성시", "김포시", "화성시",
            "광주시", "양주시", "포천시", "여주시", "가평군", "양평군", "연천군",
        ],
    },
    {
        "id": "gangwon", "name": "강원특별자치도", "coordinates": [37.8228, 128.1555],
        "regions": [
            "춘천시", "원주시", "강릉시", "동해시", "태백시", "속초시", "삼척시", "홍천군",
            "횡성군", "영월군", "평창군", "정선군", "철원군", "화천군", "양구군", "인제군",
            "고성군", "양양군",
        ],
    },
    {
        "id": "chungbuk", "name": "충청북도", "coordinates": [36.6357, 127.491],
        "regions": ["청주시", "충주시", "제천시", "보은군", "옥천군", "영동군", "증평군", "진천군", "괴산군", "음성군", "단양군"],
    },
    {
        "id": "chungnam", "name": "충청남도", "coordinates": [36.6588, 126.6728],
        "regions": [
            "천안시", "공주시", "보령시", "아산시", "서산시", "논산시", "계룡시", "당진시",
            "금산군", "부여군", "서천군", "청양군", "홍성군", "예산군", "태안군",
        ],
    },
    {
        "id": "jeonbuk", "name": "전북특별자치도", "coordinates": [35.7175, 127.153],
        "regions": [
            "전주시", "군산시", "익산시", "정읍시", "남원시", "김제시", "완주군", "진안군",
            "무주군", "장수군", "임실군", "순창군", "고창군", "부안군",
        ],
    },
    {
        "id": "jeonnam", "name": "전라남도", "coordinates": [34.816, 126.463],
        "regions": [
            "목포시", "여수시", "순천시", "나주시", "광양시", "담양군", "곡성군", "구례군",
            "고흥군", "보성군", "화순군", "장흥군", "강진군", "해남군", "영암군", "무안군",
            "함평군", "영광군", "장성군", "완도군", "진도군", "신안군",
        ],
    },
    {
        "id": "gyeongbuk", "name": "경상북도", "coordinates": [36.4919, 128.8889],
        "regions": [
            "포항시", "경주시", "김천시", "안동시", "구미시", "영주시", "영천시", "상주시",
            "문경시", "경산시", "의성군", "청송군", "영양군", "영덕군", "청도군", "고령군",
            "성주군", "칠곡군", "예천군", "봉화군", "울진군", "울릉군",
        ],
    },
    {
        "id": "gyeongnam", "name": "경상남도", "coordinates": [35.2383, 128.692],
        "regions": [
            "창원시", "진주시", "통영시", "사천시", "김해시", "밀양시", "거제시", "양산시",
            "의령군", "함안군", "창녕군", "고성군", "남해군", "하동군", "산청군", "함양군",
            "거창군", "합천군",
        ],
    },
    {
        "id": "jeju", "name": "제주특별자치도", "coordinates": [33.4996, 126.5312],
        "regions": ["제주시", "서귀포시"],
    },
]
LEGACY_REGION_IDS = {
    "서울": "seoul",
    "부산": "busan",
    "제주시": "jeju",
    "전주시": "jeonju",
    "속초시": "sokcho",
    "경주시": "gyeongju",
}
REGIONS = {}
for province in PROVINCES:
    for index, name in enumerate(province["regions"]):
        region_id = LEGACY_REGION_IDS.get(name, f"{province['id']}-{index:02d}")
        REGIONS[region_id] = {
            "id": region_id,
            "name": name,
            "province": province["id"],
            "province_name": province["name"],
        }
AREAS = REGIONS
PROVINCE_LABELS = {
    "seoul": "서울",
    "busan": "부산",
    "daegu": "대구",
    "incheon": "인천",
    "gwangju": "광주",
    "daejeon": "대전",
    "ulsan": "울산",
    "sejong": "세종",
    "gyeonggi": "경기",
    "gangwon": "강원",
    "chungbuk": "충북",
    "chungnam": "충남",
    "jeonbuk": "전북",
    "jeonnam": "전남",
    "gyeongbuk": "경북",
    "gyeongnam": "경남",
    "jeju": "제주",
}
NEIGHBORHOODS = {
    "seoul": ["홍대", "연남동", "성수동", "명동", "강남", "이태원", "잠실", "북촌"],
    "busan": ["해운대", "광안리", "서면", "남포동", "감천문화마을"],
    "daegu": ["동성로", "수성못", "서문시장"],
    "incheon": ["송도", "차이나타운", "월미도"],
    "gwangju": ["양림동", "충장로", "무등산"],
    "daejeon": ["은행동", "대전역", "유성온천", "성심당"],
    "ulsan": ["태화강", "대왕암공원"],
    "sejong": ["세종호수공원"],
    "gyeonggi": ["판교", "수원화성", "에버랜드", "행주산성"],
    "gangwon": ["경포대", "안목해변", "낙산사", "정동진"],
    "chungbuk": ["수안보온천", "법주사"],
    "chungnam": ["현충사", "독립기념관", "꽃지해수욕장"],
    "jeonbuk": ["한옥마을", "변산반도"],
    "jeonnam": ["죽녹원", "보성녹차밭", "오동도"],
    "gyeongbuk": ["불국사", "황리단길", "호미곶"],
    "gyeongnam": ["통영동피랑", "바람의언덕", "진해"],
    "jeju": ["성산일출봉", "애월", "함덕해수욕장", "우도"],
}
DETAILS_BY_PROVINCE = {
    province["id"]: list(dict.fromkeys(
        [region["name"] for region in REGIONS.values() if region["province"] == province["id"]]
        + NEIGHBORHOODS.get(province["id"], [])
    ))
    for province in PROVINCES
}
DEMO_VISITS = {
    "gyeongbokgung": "2026-03-10",
    "bukchon": "2026-03-10",
    "gamcheon": "2026-05-04",
    "haeundae": "2026-05-04",
    "seongsan": "2026-06-18",
}


def is_valid_date(value):
    return (
        isinstance(value, str)
        and re.fullmatch(r"\d{4}-\d{2}-\d{2}", value) is not None
        and _is_valid_datetime(value, "%Y-%m-%d")
    )


def _is_valid_datetime(value, format_string):
    try:
        datetime.strptime(value, format_string)
        return True
    except ValueError:
        return False


def normalize_area(area):
    if isinstance(area, str) and area in REGIONS:
        region = REGIONS[area]
        return {"province": region["province"], "detail": region["name"]}
    if not isinstance(area, dict):
        return None
    province = area.get("province")
    detail = area.get("detail")
    if (
        isinstance(province, str)
        and province in DETAILS_BY_PROVINCE
        and isinstance(detail, str)
        and detail in DETAILS_BY_PROVINCE[province]
    ):
        return {"province": province, "detail": detail}
    return None


def normalize_dates(visit):
    dates = visit.get("dates")
    if not isinstance(dates, list):
        date = visit.get("date")
        dates = [date] if is_valid_date(date) else []
    if (
        not 1 <= len(dates) <= 30
        or any(not is_valid_date(date) for date in dates)
        or len(set(dates)) != len(dates)
    ):
        return None
    return sorted(dates)


def is_valid_custom_visit(visit):
    if not isinstance(visit, dict):
        return False
    photo = visit.get("photo")
    source = visit.get("source", "memory")
    return (
        isinstance(visit.get("name"), str)
        and 1 <= len(visit["name"].strip()) <= 80
        and normalize_area(visit.get("area")) is not None
        and isinstance(visit.get("category"), str)
        and 1 <= len(visit["category"].strip()) <= 30
        and normalize_dates(visit) is not None
        and (photo is None or (
            isinstance(photo, str)
            and re.fullmatch(r"[0-9a-f]{32}\.(?:jpg|png|webp)", photo) is not None
        ))
        and isinstance(source, str)
        and source in {"onsite", "gallery", "memory"}
    )


def decode_photo_data(data_url):
    if not isinstance(data_url, str):
        raise ValueError("사진 형식이 올바르지 않습니다.")
    match = re.fullmatch(
        r"data:(image/jpeg|image/png|image/webp);base64,([A-Za-z0-9+/]+={0,2})",
        data_url,
    )
    if match is None or len(data_url) > MAX_TRIP_REQUEST_BYTES:
        raise ValueError("JPG, PNG, WEBP 사진만 최대 4MB까지 저장할 수 있습니다.")
    mime_type, encoded = match.groups()
    try:
        photo_bytes = base64.b64decode(encoded, validate=True)
    except (binascii.Error, ValueError) as error:
        raise ValueError("사진 데이터를 읽을 수 없습니다.") from error
    if not photo_bytes or len(photo_bytes) > MAX_PHOTO_BYTES:
        raise ValueError("사진은 최대 4MB까지 저장할 수 있습니다.")
    signatures = {
        "image/jpeg": photo_bytes.startswith(b"\xff\xd8\xff"),
        "image/png": photo_bytes.startswith(b"\x89PNG\r\n\x1a\n"),
        "image/webp": len(photo_bytes) >= 12 and photo_bytes[:4] == b"RIFF" and photo_bytes[8:12] == b"WEBP",
    }
    if not signatures[mime_type]:
        raise ValueError("사진 파일의 내용과 형식이 일치하지 않습니다.")
    extension = {"image/jpeg": "jpg", "image/png": "png", "image/webp": "webp"}[mime_type]
    return photo_bytes, extension


def load_visits():
    if not DATA_FILE.exists():
        return DEMO_VISITS.copy()
    with DATA_FILE.open(encoding="utf-8") as data_file:
        visits = json.load(data_file)
    if not isinstance(visits, dict):
        raise ValueError("여행 기록 데이터 형식이 올바르지 않습니다.")
    migrated = False
    for place_id, visit in list(visits.items()):
        if isinstance(place_id, str) and place_id in PLACES and is_valid_date(visit):
            continue
        if (
            isinstance(place_id, str)
            and place_id.startswith("custom-")
            and is_valid_custom_visit(visit)
        ):
            normalized = {
                "name": visit["name"].strip(),
                "area": normalize_area(visit["area"]),
                "category": visit["category"].strip(),
                "dates": normalize_dates(visit),
            }
            if "source" in visit:
                normalized["source"] = visit["source"]
            if "photo" in visit:
                normalized["photo"] = visit["photo"]
            if visit != normalized:
                visits[place_id] = normalized
                migrated = True
            continue
        raise ValueError("여행 기록 데이터 형식이 올바르지 않습니다.")
    if migrated:
        save_visits(visits)
    return visits


def save_visits(visits):
    temporary_file = DATA_FILE.with_suffix(".tmp")
    temporary_file.write_text(
        json.dumps(visits, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    temporary_file.replace(DATA_FILE)


class TravelHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        if self.path == "/api/state":
            try:
                self.send_json(200, {
                    "visits": load_visits(),
                    "regions": list(REGIONS.values()),
                    "provinces": [
                        {
                            "id": province["id"],
                            "name": province["name"],
                            "display_name": PROVINCE_LABELS[province["id"]],
                            "coordinates": province["coordinates"],
                        }
                        for province in PROVINCES
                    ],
                    "neighborhoods": NEIGHBORHOODS,
                })
            except (OSError, ValueError, TypeError, json.JSONDecodeError) as error:
                self.send_json(500, {"error": str(error)})
            return
        if self.path == "/":
            self.path = "/index.html"
        super().do_GET()

    def do_POST(self):
        if self.path not in {"/api/visits", "/api/trips"}:
            self.send_json(404, {"error": "요청한 주소를 찾을 수 없습니다."})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            maximum_length = MAX_TRIP_REQUEST_BYTES if self.path == "/api/trips" else 16384
            if length <= 0 or length > maximum_length:
                raise ValueError("요청 데이터가 올바르지 않습니다.")
            payload = json.loads(self.rfile.read(length))
            if not isinstance(payload, dict):
                raise ValueError("요청 데이터가 올바르지 않습니다.")
            visits = load_visits()

            if self.path == "/api/trips":
                visit = {
                    "name": payload.get("name"),
                    "area": payload.get("area"),
                    "category": payload.get("category"),
                    "dates": payload.get("dates"),
                    "source": payload.get("source", "memory"),
                }
                if not is_valid_custom_visit(visit):
                    self.send_json(400, {"error": "장소, 지역, 분류 또는 방문 날짜가 올바르지 않습니다."})
                    return
                visit["name"] = visit["name"].strip()
                visit["area"] = normalize_area(visit["area"])
                visit["category"] = visit["category"].strip()
                visit["dates"] = normalize_dates(visit)
                photo_path = None
                temporary_photo_path = None
                photo_data = payload.get("photo")
                try:
                    if photo_data is not None:
                        photo_bytes, extension = decode_photo_data(photo_data)
                        photo_name = f"{uuid.uuid4().hex}.{extension}"
                        PHOTO_DIR.mkdir(exist_ok=True)
                        photo_path = PHOTO_DIR / photo_name
                        temporary_photo_path = photo_path.with_suffix(photo_path.suffix + ".tmp")
                        temporary_photo_path.write_bytes(photo_bytes)
                        temporary_photo_path.replace(photo_path)
                        visit["photo"] = photo_name
                    visits[f"custom-{uuid.uuid4().hex}"] = visit
                    save_visits(visits)
                except OSError:
                    for path in (temporary_photo_path, photo_path):
                        if path is not None and path.exists():
                            path.unlink()
                    raise
                self.send_json(200, {"visits": visits})
                return

            place_id = payload.get("place_id")
            visited = payload.get("visited")
            if (
                not isinstance(place_id, str)
                or (place_id not in PLACES and not place_id.startswith("custom-"))
                or not isinstance(visited, bool)
            ):
                self.send_json(400, {"error": "장소 또는 방문 상태가 올바르지 않습니다."})
                return

            if visited:
                if place_id not in PLACES or not is_valid_date(payload.get("date")):
                    self.send_json(400, {"error": "방문 날짜가 올바르지 않습니다."})
                    return
                visits[place_id] = payload["date"]
            else:
                removed_visit = visits.pop(place_id, None)

            save_visits(visits)
            if (
                not visited
                and isinstance(removed_visit, dict)
                and isinstance(removed_visit.get("photo"), str)
            ):
                photo_path = PHOTO_DIR / removed_visit["photo"]
                if photo_path.exists():
                    photo_path.unlink()
            self.send_json(200, {"visits": visits})
        except (ValueError, TypeError, json.JSONDecodeError, UnicodeDecodeError) as error:
            self.send_json(400, {"error": str(error)})
        except OSError as error:
            self.send_json(500, {"error": str(error)})

    def send_json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer(("127.0.0.1", port), TravelHandler)
    print(f"여행 기록 시안: http://localhost:{server.server_port}", flush=True)
    server.serve_forever()
