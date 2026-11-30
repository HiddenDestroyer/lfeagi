// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export function buildScopedTradingWorkspaceAccountPath(
    accountId: string,
    suffix = "",
    ownerUserId?: string | null,
) {
    const path = `/api/trading/accounts/${encodeURIComponent(accountId)}${suffix}`;
    if (!ownerUserId) {
        return path;
    }

    const params = new URLSearchParams({ userId: ownerUserId });
    return `${path}?${params.toString()}`;
}
