import type { Metadata } from "next";
import { Alexandria, Poppins } from "next/font/google";
import "./globals.css";
import 'remixicon/fonts/remixicon.css';
import { getDirection } from "@/i18n/settings";
import Providers from "@/providers/Providers";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900']
});

const alexandria = Alexandria({
  subsets: ['latin'],
  display: 'swap',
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
    <html lang={locale} dir={dir}>
      <body className={`${poppins.className} ${alexandria.className}`}>
        <Providers>
            <Toaster
                position="top-center"
                reverseOrder={false}
                toastOptions={{
                  style: { fontSize: "14px" }
                }}
            />
            {children}
        </Providers>
      </body>
    </html>
  );
}

