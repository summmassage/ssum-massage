import {
    ShieldCheck,
    Users,
    CreditCard,
    Clock,
    LockKeyhole,
    AlertTriangle,
    Award,
} from "lucide-react";

const STATS = [
    {
        value: "10년+",
        label: "방문 마사지 운영 경력",
    },
    {
        value: "30명+",
        label: "매일 근무하는 관리사",
    },
    {
        value: "100%",
        label: "관리사 관련 자격증 보유",
    },
    {
        value: "365일",
        label: "24시간 예약 상담",
    },
];

const PRINCIPLES = [
    {
        icon: Users,
        title: "전문 여성 관리사 운영",
        description:
            "한국·태국인 20대 여성 관리사가 근무하며 전원 마사지 관련 자격증을 보유하고 있습니다. 매일 30명 이상의 관리사가 고객님의 예약 일정에 맞춰 방문 서비스를 제공합니다.",
    },
    {
        icon: ShieldCheck,
        title: "고객 맞춤 관리",
        description:
            "고객님이 선호하는 관리사 국적과 마사지 스타일, 관리 강도를 고려하여 배정합니다. 남성 고객을 위한 섬세하고 편안한 방문 마사지 서비스를 제공합니다.",
    },
    {
        icon: CreditCard,
        title: "예약금 없는 후불제",
        description:
            "예약금이나 보증금, 선입금을 요구하지 않습니다. 관리사 도착 후 결제하며 현금, 계좌이체 및 신용카드 결제가 가능합니다.",
    },
    {
        icon: Clock,
        title: "365일 24시간 운영",
        description:
            "서울, 경기, 인천 지역에서 연중무휴 예약 상담을 진행합니다. 방문 가능 여부와 예상 도착 시간, 이용 요금을 예약 전에 안내합니다.",
    },
];

export default function PromiseSection() {
    return (
        <section
            id="promise"
            className="py-[88px] sm:py-[110px] bg-brand-black scroll-mt-24"
        >
            <div className="mx-auto max-w-5xl px-5 sm:px-8">

                <header className="text-center mb-12 sm:mb-16">

                    <p className="text-gold font-semibold tracking-widest text-sm mb-4">
                        ABOUT SSUM MASSAGE
                    </p>

                    <h2
                        className="text-white font-extrabold mb-6"
                        style={{
                            fontSize: "clamp(30px, 5vw, 60px)",
                            lineHeight: 1.15,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        고객을 생각하는
                        <br />
                        <span className="text-gold">
                            썸마사지의 운영 원칙
                        </span>
                    </h2>

                    <p className="text-brand-mute max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
                        썸출장마사지는 서울·경기·인천에서
                        남성 고객을 대상으로 방문 마사지 서비스를
                        운영합니다. 관리사 배정부터 예약 상담,
                        방문 및 결제까지 고객님의 선호도와
                        이용 일정에 맞춰 안내합니다.
                    </p>

                </header>

                <article className="rounded-2xl border border-gold/30 bg-white/[0.04] p-6 sm:p-10 mb-10">

                    <div className="text-center mb-8">

                        <Award
                            className="mx-auto w-10 h-10 text-gold mb-5"
                            aria-hidden="true"
                        />

                        <p className="text-gold font-bold tracking-widest text-sm mb-4">
                            SINCE 2016
                        </p>

                        <h3 className="text-white font-extrabold text-3xl sm:text-4xl mb-5">
                            10년 이상의 운영 경험
                        </h3>

                        <p className="text-gold font-semibold text-lg mb-5">
                            경험에서 시작되는 서비스의 차이
                        </p>

                        <p className="text-brand-mute max-w-3xl mx-auto leading-relaxed break-keep">
                            2016년부터 이어온 방문 마사지 운영 경험을
                            바탕으로 고객마다 다른 마사지 선호도와
                            예약 조건을 고려하여 서비스를 제공합니다.
                            관리사 배정, 방문 일정, 이용 요금 및
                            고객 상담까지 오랜 운영 경험을 바탕으로
                            체계적으로 안내합니다.
                        </p>

                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">

                        {STATS.map((stat) => (
                            <div
                                key={stat.label}
                                className="rounded-xl border border-white/10 bg-black/20 p-5 sm:p-6 text-center"
                            >
                                <p className="text-gold text-3xl sm:text-4xl font-extrabold mb-3">
                                    {stat.value}
                                </p>

                                <p className="text-on-dark text-sm font-medium leading-relaxed break-keep">
                                    {stat.label}
                                </p>
                            </div>
                        ))}

                    </div>

                </article>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

                    {PRINCIPLES.map((item) => (
                        <article
                            key={item.title}
                            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8"
                        >

                            <item.icon
                                className="w-8 h-8 text-gold mb-5"
                                aria-hidden="true"
                            />

                            <h3 className="text-white font-bold text-xl mb-4">
                                {item.title}
                            </h3>

                            <p className="text-brand-mute text-base leading-relaxed break-keep">
                                {item.description}
                            </p>

                        </article>
                    ))}

                </div>

                <article className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-9">

                    <LockKeyhole
                        className="w-8 h-8 text-gold mb-5"
                        aria-hidden="true"
                    />

                    <h3 className="text-gold text-xl sm:text-2xl font-bold mb-5">
                        고객 개인정보 및 연락 원칙
                    </h3>

                    <p className="text-brand-mute leading-relaxed mb-5">
                        썸마사지는 고객님의 사생활과
                        개인정보를 존중합니다.
                        서비스 이용 이후 먼저 광고성 문자나
                        홍보 전화를 하지 않는 것을
                        운영 원칙으로 합니다.
                    </p>

                    <p className="text-brand-mute leading-relaxed">
                        예약 확인과 방문 안내 등
                        서비스 이용에 필요한 연락은
                        예약 과정에서 진행될 수 있습니다.
                    </p>

                </article>

                <article className="mt-6 rounded-2xl border border-gold/20 bg-white/[0.03] p-6 sm:p-9">

                    <AlertTriangle
                        className="w-7 h-7 text-gold mb-5"
                        aria-hidden="true"
                    />

                    <h3 className="text-white text-xl font-bold mb-5">
                        공식 홈페이지 및 예약 안내
                    </h3>

                    <ul className="space-y-4 text-brand-mute leading-relaxed">

                        <li>
                            썸마사지 공식 홈페이지는{" "}
                            <strong className="text-gold">
                                ssum-massage.com
                            </strong>
                            입니다.
                        </li>

                        <li>
                            공식 홈페이지의 전화 상담 버튼을
                            이용하여 예약해 주세요.
                        </li>

                        <li>
                            썸마사지는 예약금, 보증금 또는
                            선입금을 요구하지 않습니다.
                        </li>

                        <li>
                            유사한 상호를 사용하는 업체와
                            혼동하지 않도록 홈페이지 주소와
                            연락처를 확인해 주세요.
                        </li>

                    </ul>

                </article>

                <div className="mt-12 text-center">

                    <p className="text-brand-mute leading-relaxed mb-6">
                        마사지 코스와 관리사 배정,
                        방문 가능 지역에 대한 궁금한 사항은
                        전화 상담을 통해 안내해 드립니다.
                    </p>

                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center rounded-full bg-gold text-brand-black px-8 py-4 font-bold hover:bg-gold-600 transition-colors"
                    >
                        썸마사지 예약 상담
                    </a>

                </div>

            </div>
        </section>
    );
}
