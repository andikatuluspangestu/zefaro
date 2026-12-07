import { PrefsProvider, usePrefs } from "./prefs";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Included } from "./components/Included";
import { Privacy } from "./components/Privacy";
import { Install } from "./components/Install";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { Guide } from "./components/Guide";
import { routeFor, type Route } from "./seo";

function Page({ route }: { route: Route }) {
  const { t } = usePrefs();
  return (
    <>
      <a className="skip" href={route.guide ? "#guide" : "#features"}>
        {t.nav.skip}
      </a>
      <Header />
      <main className="page">
        {route.guide ? (
          <Guide guide={route.guide} />
        ) : (
          <>
            <Hero />
            <Features />
            <Included />
            <Privacy />
            <Install />
            <Faq />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

/** One page of the site, chosen by its URL path. */
export default function App({ path }: { path: string }) {
  const route = routeFor(path);
  return (
    <PrefsProvider lang={route.lang} path={route.path}>
      <Page route={route} />
    </PrefsProvider>
  );
}
