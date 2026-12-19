import PhoneCallButton from "@/component/phonecallButton";
import {
    Phone,
    MapPin,
    Users,
    CreditCard,
} from "lucide-react";

const STEPS = [
    {
        number: "01",
        icon: Phone,
        title: "전화 예약 상담",
        description:
            "현재 계신 지역과 희망 이용 시간, 원하는 마사지 코스를 말씀해 주세요.",
    },
    {
        number: "02",
        icon: Users,
        title: "맞춤 관리사 배정",
        description:
            "한국·태국인 20대 여성 관리사 중 고객님의 선호 국적과 마사지 스타일에 맞춰 배정 가능한 관리사를 안내합니다.",
    },
    {
        number: "03",
        icon: MapPin,
        title: "방문 시간 안내",
        description:
            "정확한 방문 위치를 확인한 후 예상 도착 시간을 안내합니다. 일반적으로 약 30분 내외이며 교통 및 배정 상황에 따라 달라질 수 있습니다.",
    },
    {
        number: "04",
        icon: CreditCard,
        title: "도착 후 결제 및 마사지",
        description:
            "예약금이나 선입금 없이 관리사 도착 후 결제합니다. 현금, 계좌이체 및 신용카드 결제가 가능합니다.",
    },
];

export default function ContactInfoSection() {
    return (
        <section
            id="contact"
            className="py-[88px] sm:py-[110px] bg-brand-ink scroll-mt-24"
        >
            <div className="mx-auto max-w-5xl px-5 sm:px-8">

                <header className="text-center mb-10">

                    <p className="text-gold font-semibold tracking-widest text-sm mb-4">
                        SSUM MASSAGE RESERVATION
                    </p>

                    <h2
                        className="text-white font-extrabold mb-6"
                        style={{
                            fontSize: "clamp(32px, 5vw, 60px)",
                            lineHeight: 1.15,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        전화 한 통으로
                        <br />
                        <span className="text-gold">
                            간편한 마사지 예약
                        </span>
                    </h2>

                    <p className="text-brand-mute max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
                        처음 이용하시는 고객님도 부담 없이
                        상담하실 수 있습니다.
                        원하는 관리사 스타일과 마사지 코스,
                        방문 시간을 말씀해 주세요.
                    </p>

                </header>

                <div className="mb-12 flex justify-center">
                    <PhoneCallButton />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                    {STEPS.map((step) => (
                        <article
                            key={step.number}
                            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
                        >

                            <div className="flex items-center justify-between mb-5">

                                <step.icon
                                    className="w-7 h-7 text-gold"
                                    aria-hidden="true"
                                />

                                <span className="text-gold text-2xl font-extrabold">
                                    {step.number}
                                </span>

                            </div>

                            <h3 className="text-white text-lg font-bold mb-3">
                                {step.title}
                            </h3>

                            <p className="text-brand-mute text-sm leading-relaxed break-keep">
                                {step.description}
                            </p>

                        </article>
                    ))}

                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">

                    <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">

                        <h3 className="text-gold text-xl font-bold mb-4">
                            방문 가능 장소
                        </h3>

                        <p className="text-brand-mute leading-relaxed mb-4">
                            자택, 오피스텔, 호텔 및
                            외부 방문이 허용된 숙박시설에서
                            이용하실 수 있습니다.
                        </p>

                        <p className="text-brand-mute leading-relaxed">
                            서울은 별도의 출장비 없이 운영하며,
                            경기 및 인천 일부 지역은
                            추가 출장비가 발생할 수 있습니다.
                            예약 전 최종 이용 요금을 안내합니다.
                        </p>

                    </article>

                    <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">

                        <h3 className="text-gold text-xl font-bold mb-4">
                            친구 및 다인원 예약
                        </h3>

                        <p className="text-brand-mute leading-relaxed mb-4">
                            1인부터 2인, 3인, 4인까지
                            관리사 배정 상황에 따라
                            동시 예약이 가능합니다.
                        </p>

                        <p className="text-brand-mute leading-relaxed">
                            고객 한 분당 관리사 한 명을 배정합니다.
                            자택은 분리된 방,
                            숙박시설은 각각의 객실이 필요합니다.
                        </p>

                    </article>

                </div>

                <div className="mt-10 text-center">

                    <p className="text-gold font-bold text-xl mb-3">
                        365일 24시간 예약 상담
                    </p>

                    <p className="text-brand-mute mb-6 leading-relaxed">
                        예약금 없이 편안하게 상담하세요.
                        고객님의 선호도와 이용 일정에 맞춰
                        안내해 드립니다.
                    </p>

                    <PhoneCallButton />

                </div>

            </div>
        </section>
    );
}
