import type { Region } from "@/data/regions";
import { MapPin, Clock, Phone, CreditCard } from "lucide-react";

type AreaGuide = {
    title: string;
    description: string;
    booking: string;
};

const AREA_GUIDES: Record<string, AreaGuide> = {
    seoul: {
        title: "서울 출장마사지 방문 서비스",
        description:
            "서울의 자택, 호텔 및 방문 서비스가 가능한 숙박시설에서 타이, 아로마, 스웨디시 마사지를 이용하실 수 있습니다.",
        booking:
            "예약하실 때 이용 지역과 희망 시간을 알려주시면 관리사 배정 가능 여부와 예상 도착 시간을 안내해 드립니다.",
    },
    gyeonggi: {
        title: "경기도 출장마사지 이용 안내",
        description:
            "수원, 성남, 부천, 고양, 평택 등 경기 지역에서 방문 마사지 서비스를 제공합니다.",
        booking:
            "경기도는 지역별 이동 거리가 다르므로 정확한 방문 위치와 예상 도착 시간, 추가 출장비 여부를 예약 전에 확인해 주세요.",
    },
    incheon: {
        title: "인천 출장마사지 방문 서비스",
        description:
            "부평, 송도, 구월동, 주안, 영종 등 인천 지역에서 고객님의 일정에 맞춰 방문 마사지를 안내합니다.",
        booking:
            "인천공항 및 영종도처럼 이동 조건이 다른 지역은 방문 가능 시간과 출장비를 상담 시 확인해 주세요.",
    },
    gangnam: {
        title: "강남구 방문 마사지 예약 안내",
        description:
            "역삼동, 압구정, 청담동 등 강남 지역에서 자택이나 숙박시설을 이용하는 남성 고객을 위한 방문 마사지 서비스를 제공합니다.",
        booking:
            "호텔이나 오피스텔에서 예약하시는 경우 건물명과 방문 가능 여부를 미리 알려주세요. 희망하는 관리사 국적과 마사지 스타일도 요청하실 수 있습니다.",
    },
    seocho: {
        title: "서초구 출장마사지 이용 안내",
        description:
            "교대, 서초동, 반포동 등에서 별도의 마사지샵 방문 없이 원하는 공간에서 관리를 받으실 수 있습니다.",
        booking:
            "퇴근 시간이나 저녁 시간대 예약은 희망 시간을 미리 말씀해 주시면 배정 가능한 관리사와 방문 일정을 안내해 드립니다.",
    },
    songpa: {
        title: "잠실·송파 방문 마사지 안내",
        description:
            "잠실, 방이동, 가락동 등 송파구에서 타이마사지와 아로마, 스웨디시 코스를 이용하실 수 있습니다.",
        booking:
            "아파트나 숙박시설 방문 시 정확한 위치와 출입 방법을 알려주시면 예약 상담에 도움이 됩니다.",
    },
    pyeongtaek: {
        title: "평택 출장마사지 예약 안내",
        description:
            "고덕, 소사벌 등 평택 지역에서 남성 고객을 위한 방문 마사지 서비스를 제공합니다.",
        booking:
            "평택은 방문 위치에 따라 이동 시간이 달라질 수 있습니다. 정확한 주소를 기준으로 예약 가능 여부와 도착 시간을 확인해 드립니다.",
    },
    gwangju: {
        title: "경기도 광주시 출장마사지 안내",
        description:
            "경안동, 오포, 신현동, 초월, 곤지암 등 경기도 광주시에서 방문 마사지 예약을 상담하실 수 있습니다.",
        booking:
            "외곽 지역은 이동 거리와 교통 상황에 따라 방문 조건이 달라질 수 있으므로 예상 도착 시간과 출장비를 먼저 확인해 주세요.",
    },
    anseong: {
        title: "안성 방문 마사지 예약 안내",
        description:
            "안성 시내와 공도, 원곡 등에서 타이, 아로마 및 스웨디시 마사지의 방문 가능 여부를 상담하실 수 있습니다.",
        booking:
            "예약 전에 현재 계신 지역과 원하는 이용 시간을 알려주세요. 관리사 배정 상황과 이동 조건을 확인하여 안내합니다.",
    },
    ansan: {
        title: "안산 출장마사지 이용 안내",
        description:
            "안산 중앙역 주변과 시내 주거지역 등에서 방문 마사지 서비스를 이용하실 수 있습니다.",
        booking:
            "마사지 강도와 이용 시간, 선호하는 관리사 스타일을 상담 시 요청해 주세요. 여러 명이 이용하는 경우 각각의 관리 공간이 필요합니다.",
    },
    goyang: {
        title: "고양·일산 방문 마사지 안내",
        description:
            "일산과 킨텍스 주변 등 고양 지역에서 자택 및 숙박시설 방문 마사지 예약을 상담하실 수 있습니다.",
        booking:
            "행사나 출장 일정 이후 이용하시는 경우 숙박시설의 외부 방문 가능 여부와 희망 예약 시간을 확인해 주세요.",
    },
    suwon: {
        title: "수원 출장마사지 서비스 안내",
        description:
            "인계동, 광교, 호매실 등 수원 지역에서 타이, 아로마, VIP 및 한국인 스웨디시 코스를 안내합니다.",
        booking:
            "희망 코스와 이용 시간을 먼저 선택하신 후 정확한 방문 위치를 알려주시면 관리사 배정과 예약을 상담해 드립니다.",
    },
    seongnam: {
        title: "성남·분당·판교 방문 마사지",
        description:
            "성남, 분당, 판교 지역에서 고객님의 일정과 선호도에 맞춰 방문 마사지 서비스를 제공합니다.",
        booking:
            "퇴근 후 자택에서 이용하거나 숙박시설에서 예약하실 경우 원하는 시간과 코스, 마사지 강도를 미리 알려주세요.",
    },
    yeongjong: {
        title: "영종도·인천공항 출장마사지",
        description:
            "영종도 신도시와 인천공항 주변 숙박지역에서 방문 마사지 예약을 상담하실 수 있습니다.",
        booking:
            "공항 주변 호텔과 영종도 지역은 이동 거리 및 교통 상황을 고려해야 하므로 방문 가능 시간과 추가 출장비 여부를 반드시 확인해 주세요.",
    },
    bupyeong: {
        title: "부평 출장마사지 예약 안내",
        description:
            "부평역 주변, 삼산동, 갈산동 등 부평 지역에서 원하는 마사지 코스와 이용 시간을 선택하실 수 있습니다.",
        booking:
            "한국인 또는 태국인 관리사와 선호하는 마사지 스타일을 요청하실 수 있으며 실제 배정 가능 여부는 상담 시 안내합니다.",
    },
};

export default function RegionHeroSection({
    region,
}: {
    region: Region;
}) {
    const guide = AREA_GUIDES[region.slug] ?? {
        title: `${region.name} 방문 마사지 이용 안내`,
        description:
            `${region.name}에서 이용 가능한 방문 마사지의 코스와 요금, 관리사 배정 및 예약 일정을 안내합니다.`,
        booking:
            "현재 계신 위치와 희망 이용 시간을 알려주시면 방문 가능 여부와 예상 도착 시간, 이용 요금을 확인해 드립니다.",
    };

    const ITEMS = [
        {
            icon: MapPin,
            title: "방문 위치 확인",
            text: "자택 및 방문이 허용된 숙박시설",
        },
        {
            icon: Clock,
            title: "24시간 예약 상담",
            text: "관리사 배정 및 예상 도착 시간 안내",
        },
        {
            icon: CreditCard,
            title: "100% 후불 결제",
            text: "현금·계좌이체·카드결제 가능",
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

                    <h2
                        className="text-white font-extrabold mb-6"
                        style={{
                            fontSize: "clamp(28px, 4.6vw, 52px)",
                            lineHeight: 1.2,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        {guide.title}
                    </h2>

                    <p className="text-on-dark/90 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
                        {guide.description}
                    </p>
                </header>

                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-9 mb-8">

                    <h3 className="text-gold text-xl font-bold mb-4">
                        예약 전 확인해 주세요
                    </h3>

                    <p className="text-on-dark/90 leading-relaxed">
                        {guide.booking}
                    </p>

                    <p className="text-brand-mute mt-5 leading-relaxed">
                        썸마사지는 남성 고객 전용 서비스입니다.
                        한국·태국인 20대 여성 관리사가
                        고객님의 마사지 코스와 선호 강도에 맞춰
                        방문 관리를 제공합니다.
                    </p>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                    {ITEMS.map((item) => (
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
