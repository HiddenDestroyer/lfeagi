// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import AccessGate from "@/components/auth/AccessGate";
import BacktestKnowledgeBase from "@/components/admin/BacktestKnowledgeBase";

export default function BacktestKnowledgePage() {
    return (
        <AccessGate requireAdmin>
            <BacktestKnowledgeBase />
        </AccessGate>
    );
}
