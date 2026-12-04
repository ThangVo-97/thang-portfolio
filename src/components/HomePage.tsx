import { content, type Locale } from "@/content";
import { About } from "./About";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { MobileContactBar } from "./MobileContactBar";
import { Process } from "./Process";
import { Services } from "./Services";
import { Work } from "./Work";

export function HomePage({ locale }: { locale: Locale }) {
  const t = content[locale];
  return (
    <>
      <Header locale={locale} />
      <main id="main" tabIndex={-1}>
        <Hero t={t} />
        <Services t={t} />
        <Work t={t} />
        <Process t={t} />
        <About t={t} locale={locale} />
        <Contact t={t} />
      </main>
      <Footer locale={locale} />
      <MobileContactBar t={t} />
    </>
  );
}
