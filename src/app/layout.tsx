import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import { Poppins } from "next/font/google";
import {
    SITE_URL,
    SITE_TITLE,
    SITE_DESCRIPTION,
    OG_IMAGE_PATH,
} from "@/lib/seo";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";


const poppins = Poppins({
    variable: "--font-poppins",
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800"],
    display: "swap",
    preload: false,
});

const isProduction =
    process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    robots: {
        index: isProduction,
        follow: isProduction,
    },
    openGraph: {
        type: "website",
        url: `${SITE_URL}/`,
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        siteName: "썸출장마사지",
        images: [
            {
                url: OG_IMAGE_PATH,
                width: 1384,
                height: 726,
                alt: "썸마사지 서울 경기 인천 방문 마사지 서비스",
            },
        ],
        locale: "ko_KR",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="ko"
            className={poppins.variable}
        >
            <body className="antialiased">
                {children}
                {isProduction && <Analytics />}
            </body>
        </html>
    );
}
