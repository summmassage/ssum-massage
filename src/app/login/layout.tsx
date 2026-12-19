import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
    title: "썸마사지 관리자 로그인",
    robots: { index: false, follow: false },
};

export default function LoginLayout({
    children,
}: {
    children: ReactNode;
}) {
    return <>{children}</>;
}
