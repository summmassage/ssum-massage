import Link from "next/link";
import { MapPin, ChevronRight, Home } from "lucide-react";
import { getDistricts } from "@/data/regionGroups";
import type { Region } from "@/data/regions";
import { SITE_URL } from "@/lib/seo";

const METROS = [
    { slug: "seoul", name: "서울" },
    { slug: "gyeonggi", name: "경기" },
    { slug: "incheon", name: "인천" },
];

export default function RegionLinkSection({
    region,
}: {
    region: Region;
}) {
    const districts = getDistricts(region.slug);

    const parent = METROS.find((metro) =>
        getDistricts(metro.slug)?.some(
            (district) => district.slug === region.slug
        )
    );

    const breadcrumbs = [
        {
            name: "홈",
            href: "/",
        },
        ...(parent
            ? [
                  {
                      name: parent.name,
                      href: `/${parent.slug}`,
                  },
              ]
            : []),
        {
            name: region.name,
            href: `/${region.slug}`,
        },
    ];

    const breadcrumbJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: `${SITE_URL}${item.href}`,
        })),
    };

    return (
        <section
            id="locations"
            className="bg-brand-ink border-y border-white/10 py-8 sm:py-12"
        >
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(
                        breadcrumbJsonLd
                    ).replace(/</g, "\\u003c"),
                }}
            />

            <div className="mx-auto max-w-5xl px-5 sm:px-8">

                <nav aria-label="현재 페이지 위치">
                    <ol className="flex flex-wrap items-center gap-2 text-sm">

                        {breadcrumbs.map((item, index) => {
                            const isLast =
                                index === breadcrumbs.length - 1;

                            return (
                                <li
                                    key={item.href}
                                    className="flex items-center gap-2"
                                >
                                    {index > 0 && (
                                        <ChevronRight
                                            className="w-4 h-4 text-brand-mute"
                                            aria-hidden="true"
                                        />
                                    )}

                                    {isLast ? (
                                        <span
                                            aria-current="page"
                                            className="text-white font-semibold"
                                        >
                                            {item.name}
                                        </span>
                                    ) : (
                                        <Link
                                            href={item.href}
                                            className="inline-flex items-center gap-1.5 text-gold hover:underline"
                                        >
                                            {index === 0 && (
                                                <Home
                                                    className="w-4 h-4"
                                                    aria-hidden="true"
                                                />
                                            )}

                                            {item.name}
                                        </Link>
                                    )}
                                </li>
                            );
                        })}

                    </ol>
                </nav>

                {districts && districts.length > 0 && (
                    <div className="pt-12 pb-8 sm:pt-16">

                        <header className="text-center mb-10">
                            <MapPin
                                className="mx-auto w-7 h-7 text-gold mb-4"
                                aria-hidden="true"
                            />

                            <h2 className="text-white text-3xl sm:text-4xl font-extrabold mb-4">
                                <span className="text-gold">
                                    {region.name}
                                </span>{" "}
                                방문 서비스 지역
                            </h2>

                            <p className="text-brand-mute text-base leading-relaxed">
                                이용을 원하시는 지역을 선택해 주세요.
                                방문 가능 여부와 예상 도착 시간은
                                예약 상담 시 안내해 드립니다.
                            </p>
                        </header>

                        <nav aria-label={`${region.name} 방문 가능 지역`}>
                            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                                {districts.map((district) => (
                                    <li key={district.slug}>
                                        <Link
                                            href={`/${district.slug}`}
                                            className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-on-dark font-medium hover:border-gold/50 hover:text-gold transition-colors"
                                        >
                                            {district.name}

                                            <ChevronRight
                                                className="w-4 h-4 shrink-0"
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                    </div>
                )}

            </div>
        </section>
    );
}
