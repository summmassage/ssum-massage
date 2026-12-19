import { Plus, Phone } from "lucide-react";

const FAQS = [
    {
        q: "출장마사지는 어떻게 예약하나요?",
        a: "전화 상담을 통해 현재 계신 지역, 희망 이용 시간, 마사지 코스와 선호하는 관리사 스타일을 말씀해 주세요. 방문 가능한 관리사와 예상 도착 시간, 최종 이용 요금을 안내해 드립니다.",
    },
    {
        q: "어떤 지역에서 이용할 수 있나요?",
        a: "서울, 경기, 인천 지역에서 방문 마사지 서비스를 운영합니다. 자택, 오피스텔 및 외부 방문이 허용된 숙박시설에서 이용하실 수 있으며, 세부 지역별 방문 가능 여부는 예약 상담을 통해 확인해 주세요.",
    },
    {
        q: "예약하면 얼마나 걸려서 도착하나요?",
        a: "일반적으로 약 30분 내외의 방문을 목표로 운영하고 있습니다. 다만 관리사 배정 상황, 교통 및 이동 거리에 따라 달라질 수 있으며 예약 시 예상 도착 시간을 안내합니다.",
    },
    {
        q: "어떤 관리사들이 방문하나요?",
        a: "한국인과 태국인 20대 여성 관리사가 근무하고 있으며 전원 마사지 관련 자격증을 보유하고 있습니다. 매일 30명 이상 근무하며 고객님의 선호도와 예약 가능 일정에 맞춰 관리사를 배정합니다.",
    },
    {
        q: "관리사 국적이나 스타일을 선택할 수 있나요?",
        a: "한국인 또는 태국인 관리사에 대한 선호도와 원하는 마사지 스타일, 압의 강도 등을 말씀해 주시면 가능한 관리사를 안내해 드립니다. 한국인 관리사를 원하시는 경우 한국인 스웨디시 코스도 선택하실 수 있습니다.",
    },
    {
        q: "관리사 사진을 미리 받아볼 수 있나요?",
        a: "관리사의 개인정보와 초상권 보호를 위해 개인 사진 제공은 제한하고 있습니다. 상담 시 원하시는 스타일을 말씀해 주시면 배정 가능한 관리사를 안내해 드립니다.",
    },
    {
        q: "예약금이나 선입금이 필요한가요?",
        a: "썸마사지는 예약금, 보증금 및 선입금을 요구하지 않습니다. 관리사가 도착한 후 이용 요금을 결제하는 방식으로 운영합니다.",
    },
    {
        q: "카드결제도 가능한가요?",
        a: "현금, 계좌이체 및 신용카드 결제가 가능합니다. 이용하실 코스와 출장비를 포함한 최종 결제 금액은 예약 상담 시 확인해 주세요.",
    },
    {
        q: "별도의 출장비가 있나요?",
        a: "서울 지역은 별도의 출장비 없이 이용하실 수 있습니다. 경기 및 인천 일부 외곽 지역은 방문 위치에 따라 출장비가 발생할 수 있으며 예약 전에 안내해 드립니다.",
    },
    {
        q: "친구와 함께 여러 명이 예약할 수 있나요?",
        a: "관리사 배정 상황에 따라 여러 명의 동시 예약도 가능합니다. 다인원 예약은 고객 한 분당 관리사 한 명을 배정하며, 자택에서는 분리된 방, 숙박시설에서는 각각의 객실이 필요합니다.",
    },
    {
        q: "이용 후 광고 문자나 전화가 오나요?",
        a: "썸마사지는 서비스 이용 이후 고객님에게 먼저 광고성 문자나 홍보 전화를 하지 않는 것을 운영 원칙으로 합니다. 예약 확인과 방문 안내를 위해 필요한 연락은 이용 과정에서 진행될 수 있습니다.",
    },
    {
        q: "마사지 코스와 이용 시간은 어떻게 선택하나요?",
        a: "지압과 스트레칭을 선호하시면 건식 타이, 부드러운 오일 관리를 원하시면 아로마, 복합 관리를 원하시면 VVIP 코스를 선택하실 수 있습니다. 한국인 스웨디시도 운영하며 코스별 이용 시간과 요금은 상단 요금표에서 확인하실 수 있습니다.",
    },
];

export default function FaqSection() {
    return (
        <section
            id="faq"
            className="py-[88px] sm:py-[110px] bg-brand-ink scroll-mt-24"
        >
            <div className="mx-auto max-w-4xl px-5 sm:px-8">

                <header className="text-center mb-12 sm:mb-16">

                    <p className="text-gold font-semibold tracking-widest text-sm mb-4">
                        FREQUENTLY ASKED QUESTIONS
                    </p>

                    <h2
                        className="text-white font-extrabold mb-6"
                        style={{
                            fontSize: "clamp(30px, 5vw, 60px)",
                            lineHeight: 1.15,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        썸마사지
                        <br />
                        <span className="text-gold">
                            자주 묻는 질문
                        </span>
                    </h2>

                    <p className="text-brand-mute text-base sm:text-lg leading-relaxed">
                        방문 지역, 관리사 배정, 마사지 코스,
                        예약 및 결제에 대해 자주 문의하시는
                        내용을 안내해 드립니다.
                    </p>

                </header>

                <div className="flex flex-col gap-3">

                    {FAQS.map((faq, index) => (
                        <details
                            key={faq.q}
                            className="group rounded-xl border border-white/10 bg-white/[0.04]"
                        >
                            <summary className="flex items-center gap-3 sm:gap-5 p-5 sm:p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">

                                <span className="text-gold text-sm font-bold shrink-0">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <h3 className="flex-1 text-white font-semibold text-base sm:text-lg leading-relaxed break-keep">
                                    {faq.q}
                                </h3>

                                <Plus
                                    className="w-5 h-5 text-gold shrink-0 transition-transform group-open:rotate-45"
                                    aria-hidden="true"
                                />

                            </summary>

                            <div className="px-5 sm:px-6 pb-6">

                                <p className="border-t border-white/10 pt-5 text-brand-mute text-sm sm:text-base leading-relaxed break-keep">
                                    {faq.a}
                                </p>

                            </div>

                        </details>
                    ))}

                </div>

                <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-9 text-center">

                    <h3 className="text-white font-bold text-xl sm:text-2xl mb-4">
                        추가로 궁금한 사항이 있으신가요?
                    </h3>

                    <p className="text-brand-mute leading-relaxed mb-6">
                        관리사 배정과 방문 가능 시간,
                        마사지 코스 및 이용 요금은
                        365일 24시간 상담해 드립니다.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3">

                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold text-brand-black px-7 py-4 font-bold hover:bg-gold-600 transition-colors"
                        >
                            <Phone
                                className="w-4 h-4"
                                aria-hidden="true"
                            />
                            전화 상담 및 예약
                        </a>

                        <a
                            href="#courses"
                            className="inline-flex items-center justify-center rounded-full border border-white/20 text-white px-7 py-4 font-semibold hover:bg-white/10 transition-colors"
                        >
                            코스 및 요금 확인
                        </a>

                    </div>

                </div>

            </div>
        </section>
    );
}
