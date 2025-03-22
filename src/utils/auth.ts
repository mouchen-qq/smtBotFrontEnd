import Cookies from "js-cookie";
import {AUTH_TOKEN, CUSTOMER} from "./constants";

export const allowedRoles = [CUSTOMER];

export function setAuthCredentials(token: string, role: string) {
    Cookies.set(AUTH_TOKEN, JSON.stringify({ token, role }));
}

export function getAuthCredentials() {
 
    const auth_token = Cookies.get(AUTH_TOKEN);

    if (auth_token) {
        return JSON.parse(auth_token);
    }

    return { token: null, role: null };
}

export function hasAccess(userRole:string){
    return allowedRoles.includes(userRole);
};

export function FacebookAuth(){
    const appId = process.env.NEXT_PUBLIC_FACEBOOK_CLIENT_ID;
    const redirectUri = process.env.NEXT_PUBLIC_AUTH_CALLBACK;
    const scope= "public_profile,email,catalog_management,ads_management,ads_read,business_management,pages_show_list,pages_read_engagement,pages_manage_posts,pages_manage_engagement,pages_manage_metadata,pages_read_user_content,pages_messaging,pages_manage_ads,pages_manage_cta";
    const facebookAuthUrl = `https://www.facebook.com/v17.0/dialog/oauth?client_id=${appId}&redirect_uri=${redirectUri}&scope=${scope}&response_type=code`;

    window.location.href = facebookAuthUrl;
};


