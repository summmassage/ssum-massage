import Image from "next/image";

type Review = {
    region: string;
    image: string;
    width: number;
    height: number;
    text: string;
};

const REVIEWS: Review[] = [
    {
        region: "서울 강남",
        image: "/image/review1.jpg",
        width: 472,
        height: 898,
        text: "한달에 두세번을 부르기에 이곳저곳 다 불러봤지만 이곳만큼 상담도 친절하시고 잘맞춰주시는곳이 없었습니다. 재방문 예약입니다 !",
    },
    {
        region: "경기 성남",
        image: "/image/review2.jpg",
        width: 472,
        height: 897,
        text: "자주이용하는 단골입니다. 집에서도 이용하고 친구들집에서도 몇번 부르고 지역도 이곳저곳에서 자주부르는편인데 실망시키지 않는곳이에요. 친구들과도 가끔 같이 부르는데 친구들도 단골된곳입니다ㅎㅎ",
    },
    {
        region: "인천 부평",
        image: "/image/review3.jpg",
        width: 472,
        height: 898,
        text: "근처 출장왔다 생각나서 검색하다 불러본곳 마음에 들어 예정에도 없던 연장까지^^",
    },
    {
        region: "서울 천호",
        image: "/image/review4.jpg",
        width: 472,
        height: 896,
        text: "나름 자주 이용하는곳입니다 다른곳들과 번갈아가면서 부르긴 하는데 다른곳은 한번 이용하고말아도 여긴 주기적으로 이용중입니다. 설명도 정확하고 친절하세요",
    },
];

export default function ReviewSection() {
    return (
        <section
            id="reviews"
            className="py-[88px] sm:py-[110px] bg-brand-ink scroll-mt-24"
        >
            <div className="mx-auto max-w-5xl px-5 sm:px-8">
                <div className="text-center mb-12 sm:mb-16">
                    <p className="text-gold font-semibold tracking-widest text-sm mb-4">
                        SSUM CUSTOMER REVIEWS
                    </p>

                    <h2
                        className="text-white font-extrabold mb-6"
                        style={{
                            fontSize: "clamp(32px, 5vw, 64px)",
                            lineHeight: 1.15,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        썸마사지
                        <br />
                        <span className="text-gold">
                            실제 고객 이용 후기
                        </span>
                    </h2>

                    <p className="text-brand-mute max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
                        서울, 경기, 인천에서 썸마사지를
                        이용하신 고객님들의 후기입니다.
                        예약 상담과 방문 서비스에 대한
                        고객들의 이용 경험을 확인해 보세요.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
                    {REVIEWS.map((review) => (
                        <ReviewCard
                            key={review.region}
                            review={review}
                        />
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-brand-mute mb-6 leading-relaxed">
                        원하는 관리사 스타일과 마사지 코스,
                        방문 가능 시간은 전화 상담을 통해
                        안내받으실 수 있습니다.
                    </p>

                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center rounded-full bg-gold text-brand-black px-8 py-4 font-bold hover:bg-gold-600 transition-colors"
                    >
                        전화 상담 및 예약 문의
                    </a>
                </div>
            </div>
        </section>
    );
}

function ReviewCard({
    review,
}: {
    review: Review;
}) {
    return (
        <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">

            <header className="mb-5">
                <p className="text-brand-mute text-xs font-semibold tracking-wider mb-2">
                    CUSTOMER REVIEW
                </p>

                <h3 className="text-gold font-bold text-xl sm:text-2xl">
                    {review.region} 고객 후기
                </h3>
            </header>

            <blockquote className="text-white text-base sm:text-lg leading-relaxed mb-6 break-keep">
                &ldquo;{review.text}&rdquo;
            </blockquote>

            <details className="rounded-xl border border-white/10 bg-black/20">

                <summary className="cursor-pointer text-gold font-semibold text-sm p-4">
                    고객 후기 문자 이미지 보기
                </summary>

                <figure className="p-4 pt-0">
                    <Image
                        src={review.image}
                        alt={`${review.region} 고객 후기 영역의 문자 대화 캡처`}
                        width={review.width}
                        height={review.height}
                        loading="lazy"
                        sizes="(max-width: 640px) 85vw, 320px"
                        className="mx-auto w-full max-w-[320px] h-auto rounded-lg"
                    />

                    <figcaption className="text-brand-mute text-xs text-center mt-3">
                        고객 후기 관련 문자 이미지
                    </figcaption>
                </figure>

            </details>

        </article>
    );
}
