import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
    User
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { PhoneSettings } from "@/data/type";

function isProductionSite(): boolean {
    return (
        typeof window !== "undefined" &&
        window.location.hostname === "ssum-massage.com"
    );
}

export async function login(email: string, password: string) {
    if (!isProductionSite()) {
        throw new Error("테스트 환경에서는 로그인이 제한됩니다.");
    }

    const { auth } = await import("@/lib/firebase");
    const userCredential =
        await signInWithEmailAndPassword(auth, email, password);

    return userCredential.user;
}

export function observeAuthState(
    callback: (user: User | null) => void
) {
    if (!isProductionSite()) {
        callback(null);
        return () => {};
    }

    let active = true;
    let unsubscribe: (() => void) | undefined;

    void import("@/lib/firebase")
        .then(({ auth }) => {
            if (active) {
                unsubscribe = onAuthStateChanged(auth, callback);
            }
        })
        .catch(() => {
            if (active) callback(null);
        });

    return () => {
        active = false;
        unsubscribe?.();
    };
}

export async function logout() {
    if (!isProductionSite()) return;

    const { auth } = await import("@/lib/firebase");
    await signOut(auth);
}

export async function getPhoneSettings(): Promise<PhoneSettings> {
    if (!isProductionSite()) {
        return { call1: null, call2: null };
    }

    const { db } = await import("@/lib/firebase");
    const phoneDocRef = doc(db, "settings", "phone");
    const snap = await getDoc(phoneDocRef);

    if (!snap.exists()) {
        return { call1: null, call2: null };
    }

    const data = snap.data() as PhoneSettings;

    return {
        call1: data.call1 ?? null,
        call2: data.call2 ?? null,
    };
}

export async function savePhoneSettings(
    settings: PhoneSettings
): Promise<void> {
    if (!isProductionSite()) {
        throw new Error("테스트 환경에서는 운영 데이터를 변경할 수 없습니다.");
    }

    const { db } = await import("@/lib/firebase");
    const phoneDocRef = doc(db, "settings", "phone");

    await setDoc(
        phoneDocRef,
        {
            ...(settings.call1 !== undefined
                ? { call1: settings.call1 }
                : {}),
            ...(settings.call2 !== undefined
                ? { call2: settings.call2 }
                : {}),
        },
        { merge: true }
    );
}
