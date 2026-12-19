import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Footer from "@/component/footer";
import Header from "@/component/header";
import FloatingPhoneButton from "@/component/floatingPhoneButton";
import IntroSection from "@/component/sections/introSection";
import TherapistSection from "@/component/sections/therapistSection";
import HighlightSection from "@/component/sections/highlightSection";
import CourseSection from "@/component/sections/courseSection";
import PromiseSection from "@/component/sections/promiseSection";
import ContactInfoSection from "@/component/sections/contactInfoSection";
import CautionSection from "@/component/sections/cautionSection";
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

            <HighlightSection />

            <TherapistSection />

            <RegionReviewSection region={region} />

            <CourseSection />

            <ContactInfoSection />

            <PromiseSection />

            <CautionSection />

            <FaqSection />

            <Footer />

            <FloatingPhoneButton />

        </main>
    );
}
