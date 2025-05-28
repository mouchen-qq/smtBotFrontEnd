export const API_ENDPOINTS = {
  LOGIN: "auth/access",
  REGISTER: "auth/register",
  LOGOUT: "profile/logout",
  ME: "profile/me",
  GET_ACCOUNTS_LIST: "getAccountsList",
  FACEBOOK_LOGIN: "auth/login-to-facebook",
  FACEBOOK_CONNECT: "auth/connect-to-facebook",//with auth login
  USER_FACEBOOK_PAGES_LIST: "profile/fbPagesList",
  NEW_FB_ACCOUNT: "account/new-fb-account",
  DELETE_ACCOUNT: (id: string) => `account/${id}`,
  FB_POSTS: "FbPosts",
  FB_AUTO_REPLY_LIST:"fb-auto-reply-list",
  FB_AUTO_REPLY_NEW:(id:string) => `fb-auto-reply/${id}/new`,
  FB_AUTO_REPLY_ID:(id:number) => `fb-auto-reply/${id}`,
  FB_AUTO_REPLY_ID_ACTIVE:(id:number) => `fb-auto-reply/${id}/active`,
  
};
