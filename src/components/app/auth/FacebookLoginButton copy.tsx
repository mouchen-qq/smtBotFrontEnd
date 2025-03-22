import { useTranslations } from "next-intl";
import { useEffect } from "react";

declare global {
  interface Window {
    fbAsyncInit: () => void;
    FB?: any;
  }
}

export default function FacebookLoginButton() {

  const t = useTranslations();
  
  const appId = process.env.NEXT_PUBLIC_FACEBOOK_CLIENT_ID;
  const scope = "public_profile,email,catalog_management,ads_management,ads_read,business_management,pages_show_list,pages_read_engagement,pages_manage_posts,pages_manage_engagement,pages_manage_metadata,pages_read_user_content,pages_messaging,pages_manage_ads,pages_manage_cta";

  useEffect(() => {
    if (!appId) {
      console.error("Facebook App ID is missing!");
      return;
    }

    window.fbAsyncInit = function () {
      window.FB.init({
        appId,
        cookie: true,
        xfbml: true,
        version: "v18.0",
      });
    };

    (function (d, s, id) {
      if (d.getElementById(id)) return;
      const js = d.createElement(s);
      js.id = id;
      js.src = "https://connect.facebook.net/en_US/sdk.js";
      const fjs = d.getElementsByTagName(s)[0];
      fjs?.parentNode?.insertBefore(js, fjs);
    })(document, "script", "facebook-jssdk");
  }, [appId]);

    const handleFacebookLogin = () => {
        if (typeof window.FB === "undefined") {
        console.error("Facebook SDK is not loaded yet.");
        return;
        }
    
        window.FB.login(
        (response: any) => {
            if (response.authResponse) {
            console.log("User logged in", response.authResponse);
            } else {
            console.log("User cancelled login");
            }
        },
        { scope }
        );
    };
  


  return (
    <button
      onClick={handleFacebookLogin}
      className="flex items-center gap-1.5 outline-none bg-white text-white hover:bg-zinc-50 duration-200 px-2 py-1 h-10 rounded-xl border border-zinc-300"
    >
      <i className="ri-facebook-fill text-lg text-mainColor"></i>
      <span className="text-zinc-800 text-sm font-medium">
        {t("Continue with Facebook")}
      </span>
    </button>
  );
}
