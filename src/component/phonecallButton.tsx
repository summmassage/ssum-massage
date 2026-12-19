"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { PhoneSettings } from "@/data/type";
import PhoneModal from "@/component/phoneModal";

export default function PhoneCallButton() {
    const [phones, setPhones] = useState<PhoneSettings>({ call1: null, call2: null });
    const [isMobile, setIsMobile] = useState(false);
    const [isPreview, setIsPreview] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedNumber, setSelectedNumber] = useState<string>("");

    useEffect(() => {
        (async () => {
            try {
                if (window.location.hostname !== "ssum-massage.com") {
                    setIsPreview(true);
                    return;
                }

                const { getPhoneSettings } = await import("@/lib/api");
                const settings = await getPhoneSettings();
                setPhones(settings);
            } catch (e) {
                console.error("전화번호 불러오기 실패:", e);
            } finally {
                setIsLoading(false);
            }
        })();
        const ua = navigator.userAgent.toLowerCase();
        setIsMobile(/iphone|ipad|ipod|android/.test(ua));
    }, []);

    function validPhone(value: string | null | undefined) {
        if (!value) return null;
        const number = value.replace(/[\s()-]/g, "");
        if (!/^\+?\d{8,15}$/.test(number)) return null;
        if (number === "01000000000") return null;
        return value;
    }

    const call1 = isPreview ? "010-0000-0000" : validPhone(phones.call1);
    const call2 = isPreview ? "010-0000-0000" : validPhone(phones.call2);

    function handleClick(number: string | null) {
        if (!number) return;
        if (isMobile && !isPreview) {
            window.location.href = `tel:${number}`;
        } else {
            setSelectedNumber(number);
            setModalOpen(true);
        }
    }

    return (
        <>
            <div className="flex flex-row gap-3 sm:gap-5 w-full justify-center">
                <PhoneCard label="전화상담 1" disabled={!call1} onClick={() => handleClick(call1)} />
                <PhoneCard label="전화상담 2" disabled={!call2} onClick={() => handleClick(call2)} />
            </div>

            {isLoading && (
                <p role="status" className="text-center text-sm">
                    상담 번호를 불러오는 중입니다.
                </p>
            )}
            {!isLoading && !isPreview && (!call1 || !call2) && (
                <p role="status" className="text-center text-sm">
                    일부 상담 번호를 사용할 수 없습니다. 잠시 후 다시 확인해 주세요.
                </p>
            )}

            <PhoneModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title="전화 상담 번호"
                number={selectedNumber}
            />
        </>
    );
}

function PhoneCard({
    label,
    onClick,
    disabled,
}: {
    label: string;
    disabled: boolean;
    onClick: () => void;
}) {
    return (
        <button
            type="button"
            disabled={disabled}
            onClick={onClick}
            aria-label={label}
            className="group cursor-pointer flex-1 max-w-[200px] sm:max-w-none sm:w-[320px] bg-gold text-brand-black rounded-full px-3 py-3 sm:px-5 sm:py-3.5 flex items-center justify-center gap-2 sm:gap-3 font-display font-bold transition hover:bg-gold-600 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            style={{ boxShadow: "var(--shadow-glow-gold)" }}
        >
            <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-brand-black text-gold grid place-items-center shrink-0 transition group-hover:scale-105">
                <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={2.2} />
            </span>
            <span
                className="tracking-tight text-sm sm:text-base whitespace-nowrap"
                style={{ letterSpacing: "-0.01em" }}
            >
                {label}
            </span>
        </button>
    );
}
