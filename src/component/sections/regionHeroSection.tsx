import type { Region } from "@/data/regions";
import { SEOUL_GU } from "@/data/regionGroups";
import {
    MapPin,
    Clock,
    Phone,
    CreditCard,
} from "lucide-react";

type AreaGuide = {
    areas: string;
    booking: string;
};

const AREA_GUIDES: Record<string, AreaGuide> = {
    seoul: {
        areas: "서울 25개 자치구",
        booking: "서울은 별도의 출장비 없이 운영합니다. 현재 계신 자치구와 상세 위치, 희망 시간을 알려주세요.",
    },
    gangnam: {
        areas: "역삼동, 압구정, 청담동",
        booking: "호텔이나 오피스텔 이용 시 건물명과 외부 방문 가능 여부를 확인해 주세요.",
    },
    seocho: {
        areas: "서초동, 교대, 반포동",
        booking: "퇴근 시간에 맞춰 이용하실 경우 희망 예약 시간을 미리 알려주세요.",
    },
    songpa: {
        areas: "잠실, 가락동, 방이동",
        booking: "아파트 단지명이나 숙박시설의 정확한 위치와 출입 방법을 알려주세요.",
    },
    gangdong: {
        areas: "천호동, 길동, 명일동",
        booking: "자택 방문 시 관리 공간과 공동현관 출입 방법을 확인해 주세요.",
    },
    mapo: {
        areas: "홍대, 합정, 공덕",
        booking: "번화가 숙박시설에서 이용하실 경우 정확한 건물명으로 예약해 주세요.",
    },
    yongsan: {
        areas: "이태원, 용산역 주변",
        booking: "출장이나 숙박 중 이용하시는 경우 현재 계신 숙소의 방문 가능 여부를 확인해 주세요.",
    },
    yeongdeungpo: {
        areas: "여의도, 영등포",
        booking: "업무 일정 이후 이용하실 경우 희망 시간과 마사지 코스를 함께 알려주세요.",
    },
    junggu: {
        areas: "명동, 을지로",
        booking: "호텔 예약은 호텔명과 외부 방문 규정을 먼저 확인해 주세요.",
    },
    gangbuk: {
        areas: "수유동, 미아동",
        booking: "주거지 방문 시 상세 주소와 건물 출입 방법을 알려주세요.",
    },
    gangseo: {
        areas: "마곡, 화곡동",
        booking: "오피스텔이나 숙박시설 예약 시 건물명을 정확하게 알려주세요.",
    },
    yangcheon: {
        areas: "목동, 신정동",
        booking: "아파트 방문 예약은 단지명과 방문 가능 시간 확인이 필요합니다.",
    },
    guro: {
        areas: "구로동, 구로디지털단지, 신도림",
        booking: "업무시설이나 숙박시설 이용 시 외부 방문이 가능한 공간인지 확인해 주세요.",
    },
    geumcheon: {
        areas: "가산동, 독산동",
        booking: "퇴근 이후 이용하실 경우 원하는 예약 시간을 미리 상담해 주세요.",
    },
    gwanak: {
        areas: "신림동, 봉천동",
        booking: "원룸과 오피스텔 방문 시 마사지 진행에 필요한 공간을 확보해 주세요.",
    },
    dongjak: {
        areas: "노량진, 흑석동",
        booking: "건물 위치와 출입 방법을 알려주시면 방문 일정을 확인해 드립니다.",
    },
    seodaemun: {
        areas: "신촌, 연희동, 홍제동",
        booking: "숙박시설과 주거지의 정확한 방문 위치를 기준으로 도착 시간을 안내합니다.",
    },
    jongno: {
        areas: "종로, 혜화동",
        booking: "도심 숙박시설에서 이용하실 경우 숙소명과 희망 시간을 알려주세요.",
    },
    eunpyeong: {
        areas: "불광동, 연신내",
        booking: "주거지역은 상세 주소에 따라 이동 시간이 달라질 수 있으므로 예약 시 확인해 주세요.",
    },
    gwangjin: {
        areas: "건대입구, 구의동",
        booking: "숙박시설이나 오피스텔의 외부 방문 가능 여부를 확인한 후 예약해 주세요.",
    },
    seongdong: {
        areas: "왕십리, 성수동",
        booking: "퇴근 시간대 예약은 희망 시간과 코스를 함께 말씀해 주세요.",
    },
    seongbuk: {
        areas: "돈암동, 길음동, 성신여대 주변",
        booking: "주거지 방문 시 건물 위치와 공동현관 출입 방법을 확인해 주세요.",
    },
    dongdaemun: {
        areas: "청량리, 장안동",
        booking: "역 주변 숙박시설은 정확한 숙소명으로 예약해 주세요.",
    },
    jungnang: {
        areas: "상봉동, 망우동",
        booking: "아파트나 주택 방문 시 상세 위치와 희망 시간을 알려주세요.",
    },
    nowon: {
        areas: "상계동, 중계동",
        booking: "대단지 아파트는 단지명과 방문 위치를 확인한 후 관리사를 배정합니다.",
    },
    dobong: {
        areas: "창동, 방학동",
        booking: "주거지의 상세 위치를 기준으로 방문 가능 시간과 관리사 배정 여부를 안내합니다.",
    },
    gyeonggi: {
        areas: "수원, 성남, 부천, 고양, 평택 등",
        booking: "경기도는 지역별 이동 거리가 다르므로 출장비와 예상 도착 시간을 예약 전에 확인해 주세요.",
    },
    gwacheon: {
        areas: "과천 시내, 지식정보타운",
        booking: "주거단지 또는 업무지구 주변의 상세 위치를 기준으로 예약을 상담합니다.",
    },
    gwangmyeong: {
        areas: "광명역, 철산동, 하안동",
        booking: "광명역 주변 숙박시설과 주거지역은 정확한 위치를 알려주세요.",
    },
    gwangju: {
        areas: "경안동, 신현동, 오포, 초월, 곤지암",
        booking: "외곽 지역은 이동 거리와 교통 상황에 따라 출장비 및 방문 시간이 달라질 수 있습니다.",
    },
    guri: {
        areas: "갈매동, 구리역 주변",
        booking: "갈매 지역과 구리 시내의 방문 위치를 구분하여 알려주세요.",
    },
    gunpo: {
        areas: "산본, 금정동",
        booking: "주거지나 역 주변 숙박시설에서 이용하실 경우 희망 시간을 알려주세요.",
    },
    gimpo: {
        areas: "마산동, 구래동, 장기동",
        booking: "김포는 지역별 이동 거리가 다르므로 상세 주소 확인 후 방문 시간을 안내합니다.",
    },
    namyangju: {
        areas: "다산동, 별내동",
        booking: "신도시와 외곽 지역의 이동 조건이 다르므로 정확한 방문 위치를 알려주세요.",
    },
    bucheon: {
        areas: "상동, 중동, 부천역 주변",
        booking: "숙박시설 또는 주거지 방문 시 건물명과 예약 시간을 확인해 주세요.",
    },
    seongnam: {
        areas: "성남, 분당, 판교",
        booking: "퇴근 후 이용하거나 출장 중 예약하시는 경우 희망 코스와 이용 시간을 알려주세요.",
    },
    suwon: {
        areas: "인계동, 광교, 호매실",
        booking: "인계동 숙박지역과 광교, 호매실 주거지역 등 상세 위치에 맞춰 방문 일정을 안내합니다.",
    },
    siheung: {
        areas: "배곧, 물왕동 주변",
        booking: "도심과 외곽 지역의 이동 거리가 다르므로 출장비와 도착 시간을 먼저 확인해 주세요.",
    },
    ansan: {
        areas: "안산 중앙역, 호수공원 주변",
        booking: "숙박시설 또는 주거지의 방문 위치와 관리사 선호 스타일을 알려주세요.",
    },
    anseong: {
        areas: "안성 시내, 공도, 원곡",
        booking: "시내와 외곽 지역의 이동 조건이 다르므로 방문 가능 여부를 먼저 확인해 주세요.",
    },
    anyang: {
        areas: "평촌, 범계, 안양역 주변",
        booking: "역 주변 숙박시설과 아파트는 상세 주소를 기준으로 예약을 상담합니다.",
    },
    yangju: {
        areas: "옥정신도시, 덕정동",
        booking: "신도시와 외곽 지역의 방문 거리 및 추가 출장비 여부를 확인해 주세요.",
    },
    osan: {
        areas: "오산 시내, 세교지구",
        booking: "현재 계신 생활권과 희망 이용 시간을 기준으로 방문 일정을 안내합니다.",
    },
    yongin: {
        areas: "수지구, 기흥구, 처인구",
        booking: "용인은 지역 범위가 넓으므로 구 단위와 상세 주소를 함께 알려주세요.",
    },
    uiwang: {
        areas: "의왕 시내, 백운호수 주변",
        booking: "주거단지나 외곽 지역 방문은 이동 조건을 확인한 후 예약을 진행합니다.",
    },
    uijeongbu: {
        areas: "의정부역 주변, 민락지구",
        booking: "역 주변과 신도시의 방문 위치를 구분하여 상담해 주세요.",
    },
    goyang: {
        areas: "일산, 킨텍스 주변",
        booking: "출장이나 행사 이후 숙박시설에서 이용하시는 경우 외부 방문 가능 여부를 확인해 주세요.",
    },
    paju: {
        areas: "운정신도시, 교하, 금촌",
        booking: "파주는 생활권별 이동 거리가 다르므로 방문 시간과 출장비를 먼저 확인해 주세요.",
    },
    pyeongtaek: {
        areas: "고덕, 소사벌",
        booking: "평택은 방문 위치에 따라 이동 시간이 달라질 수 있으므로 정확한 주소를 알려주세요.",
    },
    hanam: {
        areas: "미사, 감일, 위례",
        booking: "신도시 주거단지의 건물명과 방문 가능 시간을 예약 시 확인해 주세요.",
    },
    hwaseong: {
        areas: "동탄, 향남",
        booking: "화성은 지역 범위가 넓으므로 세부 지역별 방문 가능 여부와 출장비를 확인해 주세요.",
    },
    incheon: {
        areas: "부평, 송도, 구월동, 주안, 영종",
        booking: "인천 도심과 영종도는 이동 조건이 다를 수 있으므로 출장비와 방문 시간을 예약 전에 안내합니다.",
    },
    geomdan: {
        areas: "아라동, 당하동, 원당동, 마전동, 불로동",
        booking: "검단신도시와 기존 주거지역의 상세 주소를 확인하여 방문 일정을 상담합니다.",
    },
    gyeyang: {
        areas: "계산동, 작전동, 효성동",
        booking: "자택이나 숙박시설 방문 시 정확한 건물명과 희망 시간을 알려주세요.",
    },
    namdong: {
        areas: "구월동, 논현동, 만수동, 간석동",
        booking: "구월동 숙박지역과 주거지역의 방문 위치를 확인해 주세요.",
    },
    michuhol: {
        areas: "주안, 용현동, 학익동",
        booking: "주안역 주변 숙박시설 또는 자택 방문 시 정확한 위치를 알려주세요.",
    },
    bupyeong: {
        areas: "부평역 주변, 삼산동, 갈산동",
        booking: "선호하는 한국인 또는 태국인 관리사와 마사지 스타일을 상담 시 요청해 주세요.",
    },
    seohae: {
        areas: "청라, 루원시티",
        booking: "기존 인천 서구에서 명칭이 변경된 서해구 지역입니다. 검단구와 구분하여 상세 위치를 알려주세요.",
    },
    yeonsu: {
        areas: "송도, 연수동, 동춘동",
        booking: "송도 호텔이나 오피스텔 방문 시 건물명과 외부 방문 규정을 확인해 주세요.",
    },
    yeongjong: {
        areas: "영종도, 영종하늘도시, 인천공항 주변",
        booking: "공항 주변 호텔과 영종도는 이동 조건 및 추가 출장비를 예약 전에 확인해 주세요.",
    },
    jemulpo: {
        areas: "송림동, 도원동",
        booking: "행정구역 개편 이후 제물포구의 정확한 방문 주소를 기준으로 예약을 상담합니다.",
    },
};

export default function RegionHeroSection({
    region,
}: {
    region: Region;
}) {
    const guide = AREA_GUIDES[region.slug] ?? {
        areas: region.name,
        booking:
            "정확한 방문 위치와 희망 시간을 알려주시면 예약 가능 여부를 안내합니다.",
    };

    const isSeoul =
        region.slug === "seoul" ||
        SEOUL_GU.some(
            (item) => item.slug === region.slug
        );

    const items = [
        {
            icon: MapPin,
            title: "방문 가능 장소",
            text: "자택, 오피스텔 및 외부 방문이 허용된 숙박시설",
        },
        {
            icon: Clock,
            title: "24시간 예약 상담",
            text: "관리사 배정과 예상 도착 시간 안내",
        },
        {
            icon: CreditCard,
            title: "출장비 및 결제",
            text: isSeoul
                ? "서울 출장비 무료 · 도착 후 결제"
                : "출장비 사전 확인 · 도착 후 결제",
        },
    ];

    return (
        <section className="bg-brand-black py-16 sm:py-24">
            <div className="mx-auto max-w-5xl px-5 sm:px-8">

                <header className="text-center mb-10">

                    <MapPin
                        className="mx-auto text-gold h-8 w-8 mb-5"
                        aria-hidden="true"
                    />

                    <p className="text-gold text-sm font-semibold tracking-widest mb-4">
                        SSUM LOCAL SERVICE
                    </p>

                    <h2
                        className="text-white font-extrabold mb-6"
                        style={{
                            fontSize: "clamp(28px, 4.6vw, 52px)",
                            lineHeight: 1.2,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        {region.name}
                        <br />
                        <span className="text-gold">
                            출장마사지 방문 안내
                        </span>
                    </h2>

                    <p className="text-brand-mute text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
                        썸마사지는 {region.name}에서
                        건식 타이, 아로마, VVIP 및
                        한국인 스웨디시 방문 마사지
                        예약을 상담합니다.
                    </p>

                </header>

                <article className="rounded-2xl border border-gold/20 bg-white/[0.04] p-6 sm:p-9 mb-6">

                    <h3 className="text-gold text-xl font-bold mb-4">
                        {region.shortName} 주요 예약 상담 지역
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-5">

                        {guide.areas.split(",").map((area) => (
                            <span
                                key={area}
                                className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-white text-sm"
                            >
                                {area.trim()}
                            </span>
                        ))}

                    </div>

                    <p className="text-brand-mute text-sm leading-relaxed">
                        위 지역은 대표적인 예약 상담 지역이며,
                        실제 방문 가능 여부와 도착 시간은
                        상세 위치 및 관리사 배정 상황에 따라
                        안내해 드립니다.
                    </p>

                </article>

                <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-9 mb-8">

                    <h3 className="text-gold text-xl font-bold mb-4">
                        {region.shortName} 예약 전 확인사항
                    </h3>

                    <p className="text-on-dark/90 leading-relaxed mb-5">
                        {guide.booking}
                    </p>

                    <p className="text-brand-mute leading-relaxed mb-5">
                        한국·태국인 20대 여성 관리사가
                        남성 고객을 대상으로 방문 관리를
                        제공합니다. 관리사 국적과 마사지 스타일,
                        선호 강도는 예약 상담 시 요청하실 수 있습니다.
                    </p>

                    <p className="text-brand-mute leading-relaxed">
                        2016년부터 이어온 방문 마사지 운영 경험을
                        바탕으로 고객님의 예약 일정과
                        선호도에 맞춰 안내합니다.
                    </p>

                </article>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                    {items.map((item) => (
                        <article
                            key={item.title}
                            className="rounded-xl border border-white/10 bg-white/[0.04] p-6"
                        >

                            <item.icon
                                className="text-gold w-6 h-6 mb-4"
                                aria-hidden="true"
                            />

                            <h3 className="text-white font-bold text-lg mb-3">
                                {item.title}
                            </h3>

                            <p className="text-brand-mute text-sm leading-relaxed">
                                {item.text}
                            </p>

                        </article>
                    ))}

                </div>

                <div className="mt-10 flex flex-wrap justify-center gap-3">

                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-full bg-gold text-brand-black px-7 py-4 font-bold hover:bg-gold-600 transition-colors"
                    >

                        <Phone
                            className="w-4 h-4"
                            aria-hidden="true"
                        />

                        {region.shortName} 예약 상담

                    </a>

                    <a
                        href="#courses"
                        className="inline-flex items-center rounded-full border border-white/20 text-white px-7 py-4 font-semibold hover:bg-white/10 transition-colors"
                    >
                        코스 및 요금 확인
                    </a>

                </div>

            </div>
        </section>
    );
}
