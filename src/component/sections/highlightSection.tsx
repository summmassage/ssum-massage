import Image from "next/image";
import FadeUpWrapper from "@/component/fadeUpWrapper";

const ITEMS = [
    {
        image: "/image/masseuse.png",
        alt: "따뜻한 조명의 마사지 공간에 있는 여성 모델",
        title: "서울·경기·인천 방문 서비스",
        desc: "고객님의 위치와 예약 가능 시간에 맞춰 방문 일정을 안내해 드립니다.",
        width: 1122,
        height: 1402,
        maxW: 360,
    },
    {
        image: "/image/enter-room.png",
        alt: "객실 입구에 서 있는 흰색 유니폼 차림의 여성",
        title: "편안한 공간에서 받는 마사지",
        desc: "자택이나 숙박시설 등 방문 서비스가 가능한 공간에서 이용하실 수 있습니다.",
        width: 1448,
        height: 1086,
        maxW: 480,
    },
    {
        image: "/image/massage-acting.png",
        alt: "마사지 베드에 누운 고객에게 등 마사지를 하는 모습",
        title: "개인별 맞춤 마사지 케어",
        desc: "고객님의 컨디션과 선호하는 마사지 강도에 맞춰 편안한 휴식을 제공합니다.",
        width: 1254,
        height: 1254,
        maxW: 420,
    },
];

export default function HighlightSection() {
    return (
        <section className="py-[88px] sm:py-[110px] bg-brand-ink">
            <div className="mx-auto max-w-3xl px-5 sm:px-8">
                <FadeUpWrapper>
                    <div className="flex flex-col items-center text-center mb-14 sm:mb-20">
                        <h2
                            className="text-white font-extrabold"
                            style={{
                                fontSize: "clamp(32px, 5vw, 64px)",
                                lineHeight: 1.05,
                                letterSpacing: "-0.025em",
                            }}
                        >
                            <span className="text-gold">썸마사지</span> 서비스 안내
                        </h2>
                    </div>
                </FadeUpWrapper>

                <div className="flex flex-col gap-16 sm:gap-20">
                    {ITEMS.map((item, i) => (
                        <FadeUpWrapper
                            key={item.title}
                            delay={i * 160}
                        >
                            <article className="flex flex-col items-center gap-5 text-center">
                                <figure
                                    className="relative w-full rounded-[14px] overflow-hidden border border-white/[0.12] bg-white/[0.04]"
                                    style={{
                                        maxWidth: item.maxW,
                                        aspectRatio: `${item.width} / ${item.height}`,
                                    }}
                                >
                                    <Image
                                        src={item.image}
                                        alt={item.alt}
                                        fill
                                        sizes={`(max-width: 768px) 100vw, ${item.maxW}px`}
                                        className="object-cover"
                                    />
                                </figure>

                                <div className="space-y-2">
                                    <h3
                                        className="text-white font-extrabold m-0 text-2xl sm:text-3xl"
                                        style={{
                                            letterSpacing: "-0.02em",
                                            lineHeight: 1.25,
                                        }}
                                    >
                                        {item.title}
                                    </h3>

                                    <p
                                        className="text-brand-mute m-0 text-base sm:text-lg"
                                        style={{
                                            letterSpacing: "-0.01em",
                                            lineHeight: 1.6,
                                        }}
                                    >
                                        {item.desc}
                                    </p>
                                </div>
                            </article>
                        </FadeUpWrapper>
                    ))}
                </div>
            </div>
        </section>
    );
}
