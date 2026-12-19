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
import { REGIONS, getRegionBySlug } from "@/data/regions";
import { SITE_URL, OG_IMAGE_PATH } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
    return REGIONS.map((r) => ({
        region: r.slug
    }));
}

type Props = {
    params: Promise<{ region: string }>;
};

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

    return (
        <main className="min-h-screen bg-brand-black text-on-dark">
            <Header />
            <IntroSection highlightWord={region.shortName} />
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
