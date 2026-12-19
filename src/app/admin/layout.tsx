import type { Metadata } from "next";
import type { ReactNode } from "react";
import AdminLayoutClient from "./adminLayoutClient";

export const metadata: Metadata = {
    title: "썸마사지 관리자",
    robots: { index: false, follow: false },
};

export default function AdminLayout({
    children,
}: {
    children: ReactNode;
}) {
    return <AdminLayoutClient>{children}</AdminLayoutClient>;
}
