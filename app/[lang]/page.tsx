import { getDictionary } from "../../get-dictionary"; 
import { Hero } from "../../components/sections/Hero";
import { Features } from "../../components/sections/Features";
import { Contact } from "../../components/sections/Contact"; 
import { Partners } from "../../components/sections/Partners"; // <--- Import

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict: any = await getDictionary(lang);

  return (
    <main className="relative min-h-screen">
       <Hero dict={dict.hero} />
       
       <Features dict={dict.features} />

       {/* PARTNERS SECTION */}
       <Partners dict={dict.partners} />

       <Contact dict={dict.contact} />
    </main>
  );
}