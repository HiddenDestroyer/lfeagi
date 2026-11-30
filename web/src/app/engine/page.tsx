// free signals: https://194-242-56-10.sslip.io/m/gh
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function EnginePage() {
    const router = useRouter();

    useEffect(() => {
        router.replace("/reports");
    }, [router]);

    return null;
}
