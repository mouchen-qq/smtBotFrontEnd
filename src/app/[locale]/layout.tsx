import type { Metadata } from "next";
import { Alexandria, Poppins } from "next/font/google";
import "./globals.css";
import 'remixicon/fonts/remixicon.css';
import { getDirection } from "@/i18n/settings";
import Providers from "@/providers/Providers";
import { Toaster } from "react-hot-toast";
import { ConfigProvider } from "antd";
import NextTopLoader from "nextjs-toploader";

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900']
});

const alexandria = Alexandria({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-alexandria',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900']
});

export const metadata: Metadata = {
  title: "SMTBOT",
  description: "automation website",
};

export default async function LocaleLayout({
  children,
  params: {locale}
}: Readonly<{
  children: React.ReactNode;
  params: {locale: string};
}>) {

  const dir = getDirection(locale);
  return (
    <html lang={locale} dir={dir} className={`${alexandria.variable}`}>
      <body >
        <Providers>
          <ConfigProvider
            theme={{
              token: {
                fontFamily: 'var(--font-alexandria)',
              },
            }}
          >
            <NextTopLoader color="#2d74ff" height={2}  />
            <Toaster
                position="top-center"
                reverseOrder={false}
                toastOptions={{
                  style: { fontSize: "14px" }
                }}
            />
            {children}
          </ConfigProvider>
            
        </Providers>
      </body>
    </html>
  );
}

