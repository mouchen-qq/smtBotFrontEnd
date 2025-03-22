import { NextRequest, NextResponse } from 'next/server'
import { ROUTES } from './utils/routes';
import createMiddleware from 'next-intl/middleware';
import { AUTH_TOKEN} from './utils/constants';
import { routing } from './i18n/routing';

function getTokenData(request: NextRequest) {
  const authCookie = request.cookies.get(AUTH_TOKEN)?.value;
  if (!authCookie) return {};

  try {
    return JSON.parse(authCookie) || {};
  } catch (error) {
    console.error('Error parsing auth cookie', error);
    return {};
  }
}

const handleI18nRouting = createMiddleware(routing);
 
export default async function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const response = handleI18nRouting(request);
  const token = request.cookies.has(AUTH_TOKEN);
  const defaultLocale = routing.defaultLocale;
  // const session = request.cookies.get('next-auth.session-token');
  // if (!session) {
  //   return NextResponse.redirect(new URL('/login', request.url));
  // }
  //   const rewrittenPath = response.headers.get('x-middleware-rewrite'); 
  //   const detectedLocale = response.headers.get('x-middleware-request-x-next-intl-locale') || defaultLocale;

  // const pathname = rewrittenPath ? new URL(rewrittenPath).pathname : url.pathname;

  //   const authPaths = routing.locales.map(locale => `/${locale}${ROUTES.LOGIN}`);
    
  //   if (!authPaths.includes(pathname)) {
  //     if (!token) {
  //       url.pathname = detectedLocale === defaultLocale ? ROUTES.LOGIN : `/${detectedLocale}${ROUTES.LOGIN}`;
  //       return NextResponse.redirect(url);
  //     }
  //   }else{
  //     if (token) {
  //       url.pathname = detectedLocale === defaultLocale ? ROUTES.HOME : `/${detectedLocale}${ROUTES.HOME}`;
  //       return NextResponse.redirect(url);
  //     }
  //   }

  return response;
}

export const config = {
  matcher: [
    '/((?!api|_next|_vercel|.*\\..*).*)',
    '/([\\w-]+)?/users/(.+)'
  ] 
};
