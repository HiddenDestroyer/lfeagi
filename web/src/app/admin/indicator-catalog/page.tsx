// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import AccessGate from "@/components/auth/AccessGate";
import AdminIndicatorCatalogWorkspace from "@/components/admin/AdminIndicatorCatalogWorkspace";
import AdminSectionTabs from "@/components/admin/AdminSectionTabs";

export default function AdminIndicatorCatalogPage() {
    return (
        <AccessGate requireAdmin>
            <>
                <AdminSectionTabs />
                <AdminIndicatorCatalogWorkspace />
            </>
        </AccessGate>
    );
}
