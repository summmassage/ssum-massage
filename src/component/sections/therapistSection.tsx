import Image from "next/image";

const STATS = [
    {
        value: "30명+",
        label: "매일 근무 관리사",
    },
    {
        value: "100%",
        label: "마사지 자격증 보유",
    },
    {
        value: "20대",
        label: "한국·태국인 여성 관리사",
    },
    {
        value: "24시간",
        label: "예약 및 방문 상담",
    },
];

const FEATURES = [
    {
        title: "한국·태국인 여성 관리사",
        description:
            "남성 고객 전용 방문 마사지 서비스로, 선호하는 관리사 국적과 마사지 스타일을 예약 상담 시 요청하실 수 있습니다.",
    },
    {
        title: "마사지 자격증을 보유한 관리사",
        description:
            "전원 마사지 자격증을 보유하고 있으며, 타이, 아로마, 스웨디시 등 고객님이 선택한 코스에 맞춰 관리를 제공합니다.",
    },
    {
        title: "부드럽고 섬세한 맞춤 관리",
        description:
            "여성 관리사의 부드러운 손길과 세심한 관리를 선호하는 고객부터 강한 압의 마사지를 원하는 고객까지 개인별 선호도를 반영합니다.",
    },
    {
        title: "편안한 방문 마사지 이용",
        description:
            "원하는 마사지 코스와 관리사 스타일, 방문 시간 등을 상담한 후 이용하실 수 있습니다. 예약금이나 선입금 없이 후불제로 운영합니다.",
    },
];

export default function TherapistSection() {
    return (
        <section
            id="therapists"
            className="py-[88px] sm:py-[110px] bg-brand-black scroll-mt-24"
        >
            <div className="mx-auto max-w-5xl px-5 sm:px-8">

                <div className="text-center mb-12">
                    <p className="text-gold font-semibold tracking-widest text-sm mb-4">
                        SSUM PREMIUM MASSAGE
                    </p>

                    <h2
                        className="text-white font-extrabold mb-6"
                        style={{
                            fontSize: "clamp(32px, 5vw, 64px)",
                            lineHeight: 1.15,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        한국·태국인
                        <br />
                        <span className="text-gold">
                            전원 20대
                        </span>{" "}
                        여성 관리사
                    </h2>

                    <p className="text-brand-mute text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
                        남성 고객을 위한 섬세하고 편안한
                        맞춤 방문 마사지 서비스.
                        매일 30명 이상의 관리사가 근무하며,
                        고객님의 선호도와 예약 일정에 맞춰
                        관리사를 배정합니다.
                    </p>
                </div>

                <figure className="mb-10">
                    <Image
                        src="/image/therapists.png"
                        alt="따뜻한 조명의 실내 공간에 모여 있는 여성 네 명"
                        width={1448}
                        height={1086}
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 1024px"
                        className="mx-auto w-full h-auto rounded-2xl border border-white/10"
                    />
                    <figcaption className="text-brand-mute text-xs text-center mt-3">
                        썸마사지 서비스 소개 이미지
                    </figcaption>
                </figure>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-12">
                    {STATS.map((stat) => (
                        <div
                            key={stat.label}
                            className="rounded-xl border border-white/10 bg-white/[0.05] p-5 sm:p-6 text-center"
                        >
                            <p className="text-gold text-3xl sm:text-4xl font-extrabold mb-3">
                                {stat.value}
                            </p>

                            <p className="text-on-dark text-sm font-medium">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {FEATURES.map((feature) => (
                        <article
                            key={feature.title}
                            className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:p-9"
                        >
                            <h3 className="text-white text-xl sm:text-2xl font-bold mb-4">
                                {feature.title}
                            </h3>

                            <p className="text-brand-mute text-base leading-relaxed">
                                {feature.description}
                            </p>
                        </article>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center rounded-full bg-gold text-brand-black px-8 py-4 font-bold hover:bg-gold-600 transition-colors"
                    >
                        관리사 상담 및 예약
                    </a>
                </div>

            </div>
        </section>
    );
}
