import { useEffect } from 'react';

const useFacebookSdk = () => {
  const appId = process.env.NEXT_PUBLIC_FACEBOOK_CLIENT_ID;
  
  useEffect(() => {
    if (!appId || window.FB) return;

    window.fbAsyncInit = function() {
      window.FB.init({
        appId,
        cookie: true,
        xfbml: true,
        version: "v18.0",
      });
    };

    // Load script logic (same as your existing code)
    const script = document.createElement('script');
    script.src = "https://connect.facebook.net/en_US/sdk.js";
    script.async = true;
    script.defer = true;
    script.id = "facebook-jssdk";
    document.body.appendChild(script);
  }, [appId]);

  return {
    login: (scope: string) => new Promise<any>((resolve, reject) => {
      window.FB.login(resolve, { scope });
    }),
    getLoginStatus: () => new Promise<any>((resolve) => {
      window.FB.getLoginStatus(resolve);
    })
  };
};

export default useFacebookSdk;