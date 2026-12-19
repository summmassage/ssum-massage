import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/component/footer";
import Header from "@/component/header";
import FloatingPhoneButton from "@/component/floatingPhoneButton";
import IntroSection from "@/component/sections/introSection";
import TherapistSection from "@/component/sections/therapistSection";
import CourseSection from "@/component/sections/courseSection";
import ContactInfoSection from "@/component/sections/contactInfoSection";
import FaqSection from "@/component/sections/faqSection";
import RegionHeroSection from "@/component/sections/regionHeroSection";
import RegionLinkSection from "@/component/sections/regionLinkSection";
import RegionReviewSection from "@/component/sections/regionReviewSection";
import {
    REGIONS,
    getRegionBySlug,
    type Region,
} from "@/data/regions";
import { getDistricts } from "@/data/regionGroups";
import { SITE_URL, OG_IMAGE_PATH } from "@/lib/seo";

const METROS = [
    {
        slug: "seoul",
        name: "서울특별시",
    },
    {
        slug: "gyeonggi",
        name: "경기도",
    },
    {
        slug: "incheon",
        name: "인천광역시",
    },
];

export const dynamicParams = false;

export function generateStaticParams() {
    return REGIONS.map((region) => ({
        region: region.slug,
    }));
}

type Props = {
    params: Promise<{ region: string }>;
};

function getServiceArea(region: Region) {
    const metro = METROS.find(
        (item) => item.slug === region.slug
    );

    if (metro) {
        return {
            "@type": "AdministrativeArea",
            name: metro.name,
            containedInPlace: {
                "@type": "Country",
                name: "대한민국",
            },
        };
    }

    const parent = METROS.find((item) =>
        getDistricts(item.slug)?.some(
            (district) => district.slug === region.slug
        )
    );

    return {
        "@type": "AdministrativeArea",
        name: region.name,
        ...(parent
            ? {
                  containedInPlace: {
                      "@type": "AdministrativeArea",
                      name: parent.name,
                      containedInPlace: {
                          "@type": "Country",
                          name: "대한민국",
                      },
                  },
              }
            : {}),
    };
}

export async function generateMetadata({
    params,
}: Props): Promise<Metadata> {
    const { region: slug } = await params;
    const region = getRegionBySlug(slug);

    if (!region) return {};

    const title =
        `${region.shortName} 출장마사지 | 방문 서비스 및 요금 안내 - 썸마사지`;

    const description =
        `${region.name} 방문 마사지 서비스 안내. 타이, 아로마, 스웨디시 코스와 이용 요금을 확인하세요. 24시간 예약 상담 및 도착 후 결제.`;

    const url = `${SITE_URL}/${region.slug}`;

    const isProduction =
        process.env.VERCEL_ENV === "production";

    return {
        title,
        description,

        alternates: {
            canonical: url,
        },

        robots: {
            index: isProduction,
            follow: isProduction,
        },

        openGraph: {
            type: "website",
            url,
            title,
            description,
            siteName: "썸출장마사지",
            images: [
                {
                    url: OG_IMAGE_PATH,
                    width: 1384,
                    height: 726,
                    alt: `${region.name} 썸마사지 방문 서비스`,
                },
            ],
            locale: "ko_KR",
        },
    };
}

export default async function RegionPage({
    params,
}: Props) {
    const { region: slug } = await params;
    const region = getRegionBySlug(slug);

    if (!region) notFound();

    const pageUrl = `${SITE_URL}/${region.slug}`;

    const serviceJsonLd = {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${pageUrl}#service`,

        name: `${region.name} 출장마사지`,

        serviceType: "방문 마사지",

        description:
            `${region.name}에서 제공하는 타이, 아로마, 스웨디시 방문 마사지 서비스입니다.`,

        url: pageUrl,

        provider: {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: "썸출장마사지",
            url: `${SITE_URL}/`,
        },

        areaServed: getServiceArea(region),
    };

    return (
        <main className="min-h-screen bg-brand-black text-on-dark">

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(
                        serviceJsonLd
                    ).replace(/</g, "\\u003c"),
                }}
            />

            <Header />

            <IntroSection
                highlightWord={region.shortName}
            />

            <RegionHeroSection region={region} />

            <RegionLinkSection region={region} />

            <RegionReviewSection region={region} />

            <CourseSection />

            <ContactInfoSection />

            <TherapistSection />

            <FaqSection />

            <section
                id="regional-policy"
                className="bg-brand-black py-16 sm:py-20 border-t border-white/10"
            >
                <div className="mx-auto max-w-5xl px-5 sm:px-8">

                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-9">

                        <p className="text-gold font-semibold tracking-widest text-sm mb-4">
                            SSUM SERVICE POLICY
                        </p>

                        <h2 className="text-white font-extrabold text-2xl sm:text-3xl mb-5">
                            썸마사지 운영 및 이용 안내
                        </h2>

                        <p className="text-brand-mute leading-relaxed mb-6">
                            2016년부터 이어온 방문 마사지 운영 경험을
                            바탕으로 서울, 경기, 인천 지역에서
                            서비스를 제공합니다.
                            예약금 없는 후불제와
                            365일 24시간 상담을 운영합니다.
                        </p>

                        <p className="text-brand-mute leading-relaxed mb-6">
                            남성 고객을 위한 방문 마사지 서비스이며,
                            성적 서비스는 제공하지 않습니다.
                            과도한 음주 상태나 관리사에 대한
                            부적절한 행동이 발생할 경우
                            서비스 이용이 제한될 수 있습니다.
                        </p>

                        <nav
                            aria-label="썸마사지 상세 이용 안내"
                            className="flex flex-wrap gap-3"
                        >

                            <Link
                                href="/#promise"
                                className="inline-flex items-center rounded-full border border-gold/30 px-5 py-3 text-gold text-sm font-semibold hover:bg-white/10 transition-colors"
                            >
                                업체 소개 및 운영 경력
                            </Link>

                            <Link
                                href="/#caution"
                                className="inline-flex items-center rounded-full border border-white/20 px-5 py-3 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                            >
                                상세 이용 주의사항
                            </Link>

                            <Link
                                href="/"
                                className="inline-flex items-center rounded-full border border-white/20 px-5 py-3 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                            >
                                썸마사지 공식 홈페이지
                            </Link>

                        </nav>

                    </div>

                </div>
            </section>

            <Footer />

            <FloatingPhoneButton />

        </main>
    );
}
