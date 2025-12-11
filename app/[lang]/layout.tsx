import "../globals.css";
import type { Metadata } from "next";
import { getDictionary } from "../../get-dictionary"; 
import { Header } from "../../components/layout/Header"; 
import { Footer } from "../../components/layout/Footer";
import KeycloakProvider from "../providers/KeycloakProvider"; // 👈 NEU

export const metadata: Metadata = {
  title: "NaturePort",
  description: "Ecosystem Services Marketplace",
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict: any = await getDictionary(lang);

  return (
    <html lang={lang}>
      <body className="bg-black text-white antialiased overflow-x-hidden font-sans">
        
        {/* ✅ Keycloak nur als Wrapper */}
        <KeycloakProvider>
          
          <Header dict={dict.nav} />
          
          {children}

          <Footer dict={dict.footer} lang={lang} />

        </KeycloakProvider>
      </body>
    </html>
  );
}
