import Link from "next/link";

const SERVICE_AREAS = [
    {
        name: "서울",
        href: "/seoul",
    },
    {
        name: "경기",
        href: "/gyeonggi",
    },
    {
        name: "인천",
        href: "/incheon",
    },
];

export default function Footer() {
    return (
        <footer className="bg-brand-ink border-t border-white/10 pt-16 pb-8">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr] gap-10">

                    <div>
                        <Link
                            href="/"
                            aria-label="썸마사지 홈페이지"
                            className="inline-block font-display font-extrabold text-white text-5xl mb-5"
                        >
                            SSUM<span className="text-gold">.</span>
                        </Link>

                        <p className="text-white font-bold text-lg mb-3">
                            썸출장마사지
                        </p>

                        <p className="text-brand-mute text-sm leading-relaxed max-w-md">
                            서울·경기·인천에서 운영하는
                            남성 고객 전용 방문 마사지 서비스입니다.
                            한국·태국인 여성 관리사가
                            고객님의 선호 코스와 마사지 스타일에 맞춰
                            편안한 관리를 제공합니다.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-gold text-lg font-bold mb-5">
                            서비스 안내
                        </h2>

                        <ul className="space-y-3 text-brand-mute text-sm leading-relaxed">
                            <li>
                                운영시간: 365일 24시간
                            </li>

                            <li>
                                결제방식: 100% 후불제
                            </li>

                            <li>
                                현금·계좌이체·카드결제 가능
                            </li>

                            <li>
                                한국·태국인 20대 여성 관리사
                            </li>

                            <li>
                                전원 마사지 자격증 보유
                            </li>

                            <li>
                                매일 30명 이상 관리사 근무
                            </li>

                            <li>
                                예약금 및 선입금 없음
                            </li>
                        </ul>
                    </div>

                    <nav aria-label="방문 마사지 서비스 지역">
                        <h2 className="text-gold text-lg font-bold mb-5">
                            서비스 지역
                        </h2>

                        <ul className="space-y-3">
                            {SERVICE_AREAS.map((area) => (
                                <li key={area.href}>
                                    <Link
                                        href={area.href}
                                        className="text-brand-mute text-sm hover:text-gold transition-colors"
                                    >
                                        {area.name} 방문 서비스 안내
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <p className="text-brand-mute text-xs leading-relaxed mt-5">
                            상세 방문 가능 지역과
                            예상 도착 시간은
                            예약 상담 시 안내해 드립니다.
                        </p>
                    </nav>

                </div>

                <div className="border-t border-white/10 mt-10 pt-6">
                    <p className="text-brand-mute text-xs leading-relaxed mb-3">
                        썸마사지는 마사지 서비스를 제공하며,
                        서비스 범위를 벗어나는 요청이나
                        관리사에 대한 부적절한 행동은 제한됩니다.
                    </p>

                    <p className="text-brand-mute text-xs">
                        © SSUM MASSAGE. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}
