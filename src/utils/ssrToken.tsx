import { cookies } from "next/headers";
import { AUTH_TOKEN } from "./constants";

export const getCookie = () => {
    const cookieStore = cookies();
    const cookie = cookieStore.get(AUTH_TOKEN);

    if (cookie) {
        const data = JSON.parse(cookie.value);
        return data;
    }
}