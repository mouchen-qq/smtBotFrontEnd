export const ROUTES = {
    HOME: "/",
    PRIVACY_POLICY:"/privacy-policy",
    AUTOMATION:"/automation",
    LOGIN:"/login",
    SIGN_IN:"/register",
    FORGET_PASSWORD:"/forget-password",
    ACCOUNTS:"/accounts",
    PANEL:"/panel",
    FB_AUTO_REPLY:"/fb-auto-reply",
    NEW_FB_AUTO_REPLY:"/fb-auto-reply/new",
    BILLING:"/billing",
    SETTINGS:"/settings",
}

export const panelRoutes = (pageId: string) => ({
    fbAutoReply: `/${pageId}${ROUTES.FB_AUTO_REPLY}`,
    settings: `/${pageId}${ROUTES.SETTINGS}`,
    billing: `/${pageId}${ROUTES.BILLING}`
});