// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Suspense } from "react";
import LoginWorkspace from "@/components/auth/LoginWorkspace";

export default function LoginPage() {
    return (
        <Suspense fallback={null}>
            <LoginWorkspace />
        </Suspense>
    );
}
