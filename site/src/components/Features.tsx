import { usePrefs } from "../prefs";

function Shot({ src, alt, w = 1920, h = 1200 }: { src: string; alt: string; w?: number; h?: number }) {
  return <img src={src} width={w} height={h} alt={alt} loading="lazy" decoding="async" />;
}

/** Four product views, laid out four different ways: a wide tinted container, an image-first row, then two cards of unequal width. */
export function Features() {
  const { t } = usePrefs();
  const f = t.features;
  return (
    <section className="features" id="features">
      <h2 className="md-headline-l section-title">{f.title}</h2>

      <article className="feat feat-a">
        <div className="feat-copy">
          <h3 className="md-headline-m">{f.sites.title}</h3>
          <p className="md-body-l">{f.sites.text}</p>
          <p className="md-body-l">{f.sites.https}</p>
          <p className="md-body-l">{f.sites.tools}</p>
        </div>
        <figure className="feat-shot shot-crop-top">
          <Shot src="/screenshots/zefaro-02-site.png" alt={f.sites.alt} />
        </figure>
      </article>

      <article className="feat feat-b">
        <figure className="feat-shot shot-flat">
          <Shot src="/screenshots/zefaro-04-new-site.png" alt={f.newSite.alt} />
        </figure>
        <div className="feat-copy">
          <h3 className="md-headline-m">{f.newSite.title}</h3>
          <p className="md-body-l">{f.newSite.text}</p>
        </div>
      </article>

      <div className="feat-pair">
        <article className="feat feat-c1">
          <h3 className="md-title-l">{f.services.title}</h3>
          <p className="md-body-m">{f.services.text}</p>
          <figure className="feat-shot shot-flat">
            <Shot src="/screenshots/zefaro-03-services.png" alt={f.services.alt} />
          </figure>
        </article>
        <article className="feat feat-c2">
          <h3 className="md-title-l">{f.mail.title}</h3>
          <p className="md-body-m">{f.mail.text}</p>
          <figure className="feat-shot shot-flat shot-left">
            <Shot src="/screenshots/zefaro-05-mail.png" alt={f.mail.alt} />
          </figure>
        </article>
      </div>
    </section>
  );
}
