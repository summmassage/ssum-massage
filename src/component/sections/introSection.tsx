import Image from "next/image";
import { Phone, ArrowRight } from "lucide-react";

type Props = {
    highlightWord?: string;
};

export default function IntroSection({
    highlightWord,
}: Props) {
    const serviceArea =
        highlightWord || "서울·경기·인천";

    return (
        <section className="relative overflow-hidden isolate bg-brand-black pt-30 pb-8 sm:pt-35 sm:pb-24">
            <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 top-16 sm:top-18 -z-20 overflow-hidden"
            >
                <Image
                    src="/image/massage_profile.png"
                    alt=""
                    fill
                    loading="eager"
                    fetchPriority="high"
                    sizes="100vw"
                    className="object-cover object-[70%_center]"
                />

                <div
                    className="absolute inset-0 bg-gradient-to-r from-brand-black/90 via-brand-black/50 to-transparent"
                />

                <div
                    className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brand-black"
                />
            </div>

            <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
                <div className="grid items-end gap-10 lg:grid-cols-[1.25fr_.9fr] lg:gap-16">
                    <div>
                        <p className="text-gold font-semibold tracking-widest mb-4 text-sm sm:text-base">
                            SSUM MASSAGE
                        </p>

                        <h1
                            className="text-white mb-5 font-extrabold"
                            style={{
                                fontSize: "clamp(34px, 5.8vw, 72px)",
                                lineHeight: 1.15,
                                letterSpacing: "-0.025em",
                            }}
                        >
                            {serviceArea}
                            <br />

                            <span className="text-gold">
                                출장마사지
                            </span>

                            <br />
                            썸마사지
                        </h1>

                        <p
                            className="text-on-dark/90 text-base sm:text-xl max-w-xl"
                            style={{
                                lineHeight: 1.8,
                            }}
                        >
                            원하는 공간에서 편안하게 받는
                            방문 마사지 서비스.
                            타이, 아로마, 스웨디시 코스와
                            이용 요금을 확인하고 예약하세요.
                        </p>

                        <aside className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
                            <HeroStat
                                num="24"
                                unit="시간"
                                lbl="예약 상담"
                                sub="365일 연중무휴"
                            />

                            <HeroStat
                                num="100"
                                unit="%"
                                lbl="후불 결제"
                                sub="선입금 및 예약금 없음"
                            />

                            <HeroStat
                                num="방문"
                                unit=""
                                lbl="맞춤 일정"
                                sub="예약 시 예상 도착 시간 안내"
                            />
                        </aside>

                        <div className="flex flex-wrap items-center gap-3.5 mt-9">
                            <a
                                href="#contact"
                                className="group inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-gold text-brand-black font-bold transition-all duration-300 hover:bg-gold-600"
                            >
                                <Phone
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />

                                전화 상담

                                <ArrowRight
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                            </a>

                            <a
                                href="#courses"
                                className="group inline-flex items-center gap-2.5 px-6 py-4 rounded-full text-on-dark font-semibold border border-white/20 transition-all duration-300 hover:bg-white/[0.06]"
                            >
                                코스 및 요금 안내

                                <ArrowRight
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function HeroStat({
    num,
    unit,
    lbl,
    sub,
}: {
    num: string;
    unit: string;
    lbl: string;
    sub: string;
}) {
    return (
        <div className="flex flex-col rounded-xl sm:rounded-2xl bg-white/[0.06] border border-white/[0.1] backdrop-blur-md p-3 sm:p-6">
            <div className="text-gold font-bold leading-none mb-3 text-[24px] sm:text-[38px]">
                {num}

                {unit && (
                    <small className="text-brand-mute font-medium ml-1 text-xs sm:text-lg">
                        {unit}
                    </small>
                )}
            </div>

            <div className="text-on-dark font-semibold mb-2 text-xs sm:text-lg">
                {lbl}
            </div>

            <div className="text-brand-mute text-[11px] sm:text-sm leading-relaxed">
                {sub}
            </div>
        </div>
    );
}
