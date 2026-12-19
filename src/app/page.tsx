import type { Metadata } from "next";
import Footer from "@/component/footer";
import Header from "@/component/header";
import FloatingPhoneButton from "@/component/floatingPhoneButton";
import IntroSection from "@/component/sections/introSection";
import TherapistSection from "@/component/sections/therapistSection";
import HighlightSection from "@/component/sections/highlightSection";
import CourseSection from "@/component/sections/courseSection";
import ReviewSection from "@/component/sections/reviewSection";
import PromiseSection from "@/component/sections/promiseSection";
import ContactInfoSection from "@/component/sections/contactInfoSection";
import CautionSection from "@/component/sections/cautionSection";
import FaqSection from "@/component/sections/faqSection";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/seo";

export const metadata: Metadata = {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    alternates: {
        canonical: `${SITE_URL}/`,
    },
};

const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: "썸출장마사지",
            alternateName: ["썸마사지", "SSUM"],
            url: `${SITE_URL}/`,
            description: SITE_DESCRIPTION,
            areaServed: [
                {
                    "@type": "AdministrativeArea",
                    name: "서울특별시",
                },
                {
                    "@type": "AdministrativeArea",
                    name: "경기도",
                },
                {
                    "@type": "AdministrativeArea",
                    name: "인천광역시",
                },
            ],
        },
        {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: "썸출장마사지",
            alternateName: "썸마사지",
            inLanguage: "ko-KR",
            publisher: {
                "@id": `${SITE_URL}/#organization`,
            },
        },
    ],
};

export default function Home() {
    return (
        <main className="min-h-screen bg-brand-black text-on-dark">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(
                        organizationJsonLd
                    ).replace(/</g, "\\u003c"),
                }}
            />

            <Header />
            <IntroSection />
            <HighlightSection />
            <TherapistSection />
            <ReviewSection />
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
