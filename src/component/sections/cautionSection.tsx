import {
    HeartHandshake,
    ShieldCheck,
    AlertTriangle,
    Phone,
    CreditCard,
    Users,
} from "lucide-react";

const POLICIES = [
    {
        icon: HeartHandshake,
        title: "서로 존중하는 마사지 이용",
        description:
            "고객님과 관리사 모두 편안하고 안전한 환경에서 서비스를 이용할 수 있도록 상호 존중을 부탁드립니다. 원하시는 마사지 강도와 집중 관리 부위는 관리사에게 편하게 말씀해 주세요.",
    },
    {
        icon: ShieldCheck,
        title: "마사지 전 건강 상태 확인",
        description:
            "최근 부상이나 수술 이력, 피부 질환, 오일 알레르기 등 주의가 필요한 사항은 마사지 시작 전에 알려주세요. 관리 중 불편함이나 통증이 발생하면 즉시 말씀해 주시기 바랍니다.",
    },
    {
        icon: CreditCard,
        title: "예약 및 결제 금액 확인",
        description:
            "마사지 코스와 이용 시간, 출장비 발생 여부를 예약 상담 시 확인해 드립니다. 예약금이나 선입금 없이 관리사 도착 후 결제하며 현금, 계좌이체, 신용카드 결제가 가능합니다.",
    },
    {
        icon: Users,
        title: "남성 고객 및 다인원 예약",
        description:
            "썸마사지는 남성 고객 전용 방문 마사지 서비스입니다. 다인원 예약 시 고객 한 분당 관리사 한 명을 배정하며 각각 독립된 관리 공간이 필요합니다.",
    },
];

export default function CautionSection() {
    return (
        <section
            id="caution"
            className="py-[88px] sm:py-[110px] bg-brand-ink scroll-mt-24"
        >
            <div className="mx-auto max-w-5xl px-5 sm:px-8">

                <header className="text-center mb-12 sm:mb-16">

                    <p className="text-gold font-semibold tracking-widest text-sm mb-4">
                        SSUM SERVICE POLICY
                    </p>

                    <h2
                        className="text-white font-extrabold mb-6"
                        style={{
                            fontSize: "clamp(30px, 5vw, 56px)",
                            lineHeight: 1.2,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        편안한 마사지 이용을 위한
                        <br />
                        <span className="text-gold">
                            서비스 이용 안내
                        </span>
                    </h2>

                    <p className="text-brand-mute max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
                        고객님과 관리사 모두 안전하고
                        편안하게 이용할 수 있도록
                        예약 전 아래 사항을 확인해 주세요.
                    </p>

                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

                    {POLICIES.map((policy) => (
                        <article
                            key={policy.title}
                            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8"
                        >

                            <policy.icon
                                className="w-8 h-8 text-gold mb-5"
                                aria-hidden="true"
                            />

                            <h3 className="text-white font-bold text-xl mb-4">
                                {policy.title}
                            </h3>

                            <p className="text-brand-mute text-base leading-relaxed break-keep">
                                {policy.description}
                            </p>

                        </article>
                    ))}

                </div>

                <article className="mt-8 rounded-2xl border border-gold/20 bg-white/[0.03] p-6 sm:p-9">

                    <div className="flex items-center gap-3 mb-6">

                        <AlertTriangle
                            className="w-7 h-7 text-gold shrink-0"
                            aria-hidden="true"
                        />

                        <h3 className="text-white text-xl sm:text-2xl font-bold">
                            예약 및 이용 시 주의사항
                        </h3>

                    </div>

                    <ul className="space-y-5 text-brand-mute leading-relaxed">

                        <li>
                            <strong className="text-white">
                                과도한 음주
                            </strong>
                            <p className="mt-2">
                                만취 상태에서는 고객님과 관리사의
                                안전을 위해 서비스 이용이
                                제한될 수 있습니다.
                            </p>
                        </li>

                        <li>
                            <strong className="text-white">
                                관리사 보호 및 서비스 범위
                            </strong>
                            <p className="mt-2">
                                썸마사지는 전문 마사지 서비스를
                                제공하며 성적 서비스는 제공하지
                                않습니다. 폭언, 폭행, 성희롱 또는
                                서비스 범위를 벗어나는 요구가
                                발생하면 관리사는 서비스를
                                중단하고 퇴실할 수 있습니다.
                            </p>
                        </li>

                        <li>
                            <strong className="text-white">
                                예약 가능한 전화번호
                            </strong>
                            <p className="mt-2">
                                원활한 예약 확인과 방문 안내를 위해
                                070 인터넷 전화, 공중전화,
                                발신번호 표시 제한 번호로는
                                예약을 받지 않습니다.
                            </p>
                        </li>

                        <li>
                            <strong className="text-white">
                                방문 장소 확인
                            </strong>
                            <p className="mt-2">
                                자택, 오피스텔 및 외부 방문이
                                허용된 숙박시설에서 이용할 수
                                있습니다. 방문이 제한되는 장소는
                                예약 전에 확인해 주세요.
                            </p>
                        </li>

                    </ul>

                </article>

                <div className="mt-12 text-center">

                    <p className="text-brand-mute mb-6 leading-relaxed">
                        이용 조건이나 예약 방법에 대해
                        궁금한 사항이 있으시면
                        24시간 전화 상담을 통해 확인해 주세요.
                    </p>

                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-gold text-brand-black px-8 py-4 font-bold hover:bg-gold-600 transition-colors"
                    >
                        <Phone
                            className="w-4 h-4"
                            aria-hidden="true"
                        />
                        이용 안내 및 예약 상담
                    </a>

                </div>

            </div>
        </section>
    );
}
