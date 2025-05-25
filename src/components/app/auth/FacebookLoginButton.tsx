import { useProfile } from "@/providers/ProfileProvider";
import { API_ENDPOINTS } from "@/utils/api/endpoints";
import { setAuthCredentials } from "@/utils/auth";
import useFacebookSdk from "@/utils/hook/useFacebookSdk";
import UseCustomMutation from "@/utils/hook/useMutation";
import { ROUTES } from "@/utils/routes";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import toast from "react-hot-toast";

declare global {
  interface Window {
    fbAsyncInit: () => void;
    FB?: any;
  }
}

export default function FacebookLoginButton() {

    const { refetch } = useProfile();
  const t = useTranslations();
  
  const scope = "public_profile,email,catalog_management,ads_management,ads_read,business_management,pages_show_list,pages_read_engagement,pages_manage_posts,pages_manage_engagement,pages_manage_metadata,pages_read_user_content,pages_messaging,pages_manage_ads,pages_manage_cta";
  const { mutate: authFacebook, isPending: loading } = UseCustomMutation(API_ENDPOINTS.FACEBOOK_LOGIN);
  const { login } = useFacebookSdk();

  const handleLogin = async () => {
    try {
      const response = await login(scope);
      if (response.authResponse) {
        const token = response.authResponse.accessToken;
        const values = {
          token,
          action:'login'
        }
        authFacebook(values,
            {
                onSuccess: ({data}) => {
                    setAuthCredentials(data?.token, data?.role);
            
                    refetch();
    
                    toast.success(t('Welcome back! 🙂'));

                    setTimeout(() => {
                            window.location.href = ROUTES.ACCOUNTS;
                    }, 500);

                },
                onError: (error: any) => {
                    
                }
            }
        )
      }
    } catch (error) {
      toast.error(t('Login failed'));
    }
  };


  return (
    <button
      onClick={handleLogin}
      className="flex items-center gap-1.5 outline-none bg-white text-white hover:bg-zinc-50 duration-200 px-2 py-1 h-10 rounded-xl border border-zinc-300"
    >
      <i className="ri-facebook-fill text-lg text-mainColor"></i>
      <span className="text-zinc-800 text-sm font-medium">
        {t("Continue with Facebook")}
      </span>
    </button>
  );
}
