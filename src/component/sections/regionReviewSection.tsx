import type { Region } from "@/data/regions";
import { MessageSquareQuote } from "lucide-react";

export default function RegionReviewSection({
    region,
}: {
    region: Region;
}) {
    return (
        <section
            id="reviews"
            className="py-[88px] sm:py-[110px] bg-brand-ink scroll-mt-24"
        >
            <div className="mx-auto max-w-5xl px-5 sm:px-8">

                <header className="text-center mb-12 sm:mb-16">

                    <p className="text-gold font-semibold tracking-widest text-sm mb-4">
                        SSUM CUSTOMER REVIEWS
                    </p>

                    <h2
                        className="text-white font-extrabold mb-6"
                        style={{
                            fontSize: "clamp(30px, 5vw, 56px)",
                            lineHeight: 1.2,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        <span className="text-gold">
                            {region.name}
                        </span>
                        <br />
                        실제 고객 이용 후기
                    </h2>

                    <p className="text-brand-mute max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
                        {region.name}에서 썸마사지의 방문 서비스를
                        이용하신 고객님들의 후기입니다.
                        상담부터 관리사 배정, 마사지 이용까지
                        실제 고객들의 경험을 확인해 보세요.
                    </p>

                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

                    {region.reviews.map((text, index) => (
                        <article
                            key={index}
                            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8"
                        >
                            <MessageSquareQuote
                                className="h-7 w-7 text-gold mb-5"
                                aria-hidden="true"
                            />

                            <h3 className="text-gold text-base font-bold mb-4">
                                {region.shortName} 고객 후기
                            </h3>

                            <blockquote className="text-on-dark text-base sm:text-lg leading-relaxed break-keep">
                                &ldquo;{text}&rdquo;
                            </blockquote>

                        </article>
                    ))}

                </div>

                <div className="mt-12 text-center">

                    <p className="text-brand-mute text-base leading-relaxed mb-6">
                        선호하는 관리사 국적과 마사지 스타일,
                        코스 및 방문 가능 시간은
                        예약 상담 시 안내해 드립니다.
                    </p>

                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center rounded-full bg-gold text-brand-black px-8 py-4 font-bold hover:bg-gold-600 transition-colors"
                    >
                        {region.shortName} 전화 상담 및 예약
                    </a>

                </div>

            </div>
        </section>
    );
}
