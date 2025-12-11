import { getDictionary } from "../../../get-dictionary";
import { OnboardingWizard } from "../../../components/onboarding/OnboardingWizard";

export default async function OnboardingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict: any = await getDictionary(lang);

  return (
    <main className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden">
      
      {/* Background Ambience (ähnlich wie Hero, aber statisch) */}
      <div className="fixed inset-0 -z-10 bg-black">
         {/* Green Spot Top Left */}
         <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#00CC36]/10 blur-[120px] rounded-full mix-blend-screen animate-pulse duration-[10s]"></div>
         {/* Blue Spot Bottom Right */}
         <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full mix-blend-screen"></div>
      </div>

      <div className="container mx-auto relative z-10">
         <div className="text-center mb-12 max-w-2xl mx-auto">
             <div className="inline-block mb-4 px-4 py-1 rounded-full border border-white/10 bg-white/5 text-[#59FF85] text-xs font-bold tracking-widest uppercase">
                Step 1 of 4
             </div>
             <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-glow">
                {dict.onboarding.title}
             </h1>
             <p className="text-gray-400 text-lg">
                {dict.onboarding.subtitle}
             </p>
         </div>

         {/* Der Wizard */}
         <OnboardingWizard dict={dict.onboarding} lang={lang} />
      </div>

    </main>
  );
}