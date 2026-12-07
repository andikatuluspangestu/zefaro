import { PrefsProvider, usePrefs } from "./prefs";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Stack } from "./components/Stack";
import { Included } from "./components/Included";
import { Privacy } from "./components/Privacy";
import { Install } from "./components/Install";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";

function Page() {
  const { t } = usePrefs();
  return (
    <>
      <a className="skip" href="#features">
        {t.nav.skip}
      </a>
      <Header />
      <main className="page">
        <Hero />
        <Stack />
        <Included />
        <Privacy />
        <Install />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

/** The one page of the site. */
export default function App(_props: { path: string }) {
  return (
    <PrefsProvider>
      <Page />
    </PrefsProvider>
  );
}
