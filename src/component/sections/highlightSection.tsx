import Image from "next/image";
import { CheckCircle2, Phone } from "lucide-react";

const ITEMS = [
    {
        image: "/image/masseuse.png",
        alt: "따뜻한 조명의 마사지 공간에 있는 여성 모델",
        title: "출장마사지란 무엇인가요?",
        description:
            "출장마사지는 고객이 마사지샵을 직접 방문하지 않고 원하는 장소에서 관리사의 방문을 통해 마사지를 받는 서비스입니다. 썸마사지는 서울, 경기, 인천 지역에서 방문 서비스를 운영합니다.",
        features: [
            "365일 24시간 예약 상담",
            "서울 지역 출장비 무료",
            "고객 일정에 맞춘 방문 상담",
        ],
        width: 1122,
        height: 1402,
    },
    {
        image: "/image/enter-room.png",
        alt: "객실 입구에 서 있는 흰색 유니폼 차림의 여성",
        title: "방문 마사지 이용 전 준비사항",
        description:
            "자택, 오피스텔, 호텔 및 외부 방문이 허용된 숙박시설에서 이용할 수 있습니다. 마사지 진행에 필요한 공간을 확보하고 정확한 방문 위치를 알려주세요.",
        features: [
            "정확한 방문 주소 확인",
            "편안한 마사지 공간 확보",
            "숙박시설 외부 방문 가능 여부 확인",
        ],
        width: 1448,
        height: 1086,
    },
    {
        image: "/image/massage-acting.png",
        alt: "마사지 베드에 누운 고객에게 등 마사지를 하는 모습",
        title: "나에게 맞는 마사지 선택 방법",
        description:
            "지압과 스트레칭을 선호한다면 건식 타이, 부드러운 관리를 원한다면 아로마 또는 스웨디시 코스를 선택할 수 있습니다. 여러 관리 방식을 함께 원하시는 고객에게는 VVIP 복합 코스를 안내합니다.",
        features: [
            "선호하는 마사지 강도 요청",
            "집중적으로 관리받고 싶은 부위 전달",
            "개인별 선호도에 따른 코스 선택",
        ],
        width: 1254,
        height: 1254,
    },
];

export default function HighlightSection() {
    return (
        <section
            id="service-guide"
            className="py-[88px] sm:py-[110px] bg-brand-ink scroll-mt-24"
        >
            <div className="mx-auto max-w-5xl px-5 sm:px-8">

                <header className="text-center mb-12 sm:mb-16">

                    <p className="text-gold font-semibold tracking-widest text-sm mb-4">
                        SSUM MASSAGE GUIDE
                    </p>

                    <h2
                        className="text-white font-extrabold mb-6"
                        style={{
                            fontSize: "clamp(30px, 5vw, 60px)",
                            lineHeight: 1.15,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        처음 이용하시는 고객을 위한
                        <br />
                        <span className="text-gold">
                            출장마사지 이용 가이드
                        </span>
                    </h2>

                    <p className="text-brand-mute max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
                        방문 마사지의 이용 방법부터
                        예약 전 준비사항과 마사지 코스 선택까지.
                        2016년부터 이어온 운영 경험을 바탕으로
                        고객님께 필요한 정보를 안내합니다.
                    </p>

                </header>

                <div className="flex flex-col gap-12 sm:gap-16">

                    {ITEMS.map((item, index) => (
                        <article
                            key={item.title}
                            className="grid grid-cols-1 md:grid-cols-2 items-center gap-7 sm:gap-10"
                        >

                            <figure
                                className={`relative w-full max-w-[420px] mx-auto rounded-2xl overflow-hidden border border-white/10 bg-white/[0.04] ${
                                    index % 2 === 1
                                        ? "md:order-2"
                                        : ""
                                }`}
                                style={{
                                    aspectRatio:
                                        `${item.width} / ${item.height}`,
                                }}
                            >

                                <Image
                                    src={item.image}
                                    alt={item.alt}
                                    fill
                                    sizes="(max-width: 480px) 90vw, (max-width: 767px) 420px, (max-width: 1024px) 45vw, 420px"
                                    className="object-cover"
                                    loading="lazy"
                                />

                            </figure>

                            <div>

                                <p className="text-gold font-bold text-sm tracking-widest mb-4">
                                    GUIDE {String(index + 1).padStart(2, "0")}
                                </p>

                                <h3 className="text-white font-extrabold text-2xl sm:text-3xl leading-tight mb-5">
                                    {item.title}
                                </h3>

                                <p className="text-brand-mute text-base leading-relaxed mb-6 break-keep">
                                    {item.description}
                                </p>

                                <ul className="space-y-4">

                                    {item.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-start gap-3 text-on-dark text-sm sm:text-base"
                                        >

                                            <CheckCircle2
                                                className="w-5 h-5 text-gold shrink-0"
                                                aria-hidden="true"
                                            />

                                            <span>{feature}</span>

                                        </li>
                                    ))}

                                </ul>

                            </div>

                        </article>
                    ))}

                </div>

                <article className="mt-12 rounded-2xl border border-gold/20 bg-white/[0.04] p-6 sm:p-9">

                    <h3 className="text-gold text-xl sm:text-2xl font-bold mb-5">
                        마사지 이용 시 참고사항
                    </h3>

                    <p className="text-brand-mute leading-relaxed mb-4">
                        마사지 강도는 무조건 강할수록 좋은 것이
                        아닙니다. 개인의 컨디션과 선호도에 따라
                        편안한 강도로 조절하는 것이 중요합니다.
                    </p>

                    <p className="text-brand-mute leading-relaxed mb-4">
                        최근 부상이나 수술 이력,
                        피부 질환 또는 오일 알레르기가 있다면
                        마사지 전에 반드시 알려주세요.
                        관리 중 통증이나 불편함이 발생하면
                        즉시 말씀해 주시기 바랍니다.
                    </p>

                    <p className="text-brand-mute text-sm leading-relaxed">
                        썸마사지의 서비스는 휴식과 편안함을 위한
                        방문 마사지이며 의료행위나 질환 치료를
                        목적으로 하지 않습니다.
                    </p>

                </article>

                <div className="mt-10 text-center">

                    <h3 className="text-white font-bold text-xl sm:text-2xl mb-4">
                        어떤 코스를 선택해야 할지 고민되시나요?
                    </h3>

                    <p className="text-brand-mute mb-6 leading-relaxed">
                        코스별 관리 방식과 이용 요금을 비교하거나
                        전화 상담을 통해 안내받으실 수 있습니다.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3">

                        <a
                            href="#courses"
                            className="inline-flex items-center justify-center rounded-full bg-gold text-brand-black font-bold px-8 py-4 hover:bg-gold-600 transition-colors"
                        >
                            마사지 코스 및 요금 확인
                        </a>

                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 text-white font-semibold px-8 py-4 hover:bg-white/10 transition-colors"
                        >

                            <Phone
                                className="w-4 h-4"
                                aria-hidden="true"
                            />

                            전화 예약 상담

                        </a>

                    </div>

                </div>

            </div>
        </section>
    );
}
