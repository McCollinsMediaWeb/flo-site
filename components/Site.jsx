import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import CategoryLink from './CategoryLink';
import EnquiryForm from './EnquiryForm';
import FeaturedCarousel from './FeaturedCarousel';
import Parallax from './Parallax';
import RangeSection from './RangeSection';

const yes = (v, d = true) => (v === undefined || v === '' ? d : v === 'yes' || v === true);
const isExternal = (u) => /^https?:\/\//i.test(u || '');

function fontHref(font) {
  const f = encodeURIComponent(font || 'Inter').replace(/%20/g, '+');
  return `https://fonts.googleapis.com/css2?family=${f}:wght@400;500;600;700&family=Tajawal:wght@500;700&display=swap`;
}

function Head({ s }) {
  if (!s.title && !s.subtitle) return null;
  return (
    <div className={`head ${s.align === 'center' ? 'center' : ''}`}>
      {s.title ? <h2>{s.title}</h2> : null}
      {s.subtitle ? <p className="sub">{s.subtitle}</p> : null}
    </div>
  );
}

function Hero({ s, site, enquiryId }) {
  const copy = (
    <div className="ht">
      {s.tagline ? <p className="tag">{s.tagline}</p> : null}
      <h1>{s.title}</h1>
      {s.arabic ? <p className="ar" lang="ar" dir="rtl">{s.arabic}</p> : null}
      {s.lede ? <p className="sub lede">{s.lede}</p> : null}
      <div className="btns">
        {s.primaryLabel ? <Link className="btn btn-a" href={`#${enquiryId}`}>{s.primaryLabel}</Link> : null}
        {s.secondaryLabel ? (
          <a className="btn btn-o" href={s.secondaryLink || site.amazonStore || '#'} target="_blank" rel="noopener">{s.secondaryLabel}</a>
        ) : null}
      </div>
    </div>
  );
  if (s.layout === 'banner') {
    const desk = s.desktopBanner || s.mobileBanner;
    const mob = s.mobileBanner || s.desktopBanner;
    let picture = null;
    if (desk || mob) {
      const { props: { srcSet: mobSrcSet } } = getImageProps({
        src: mob,
        alt: '',
        width: 1000,
        height: 1200,
        sizes: '100vw',
        unoptimized: isExternal(mob),
        priority: true,
      });
      const { props: deskProps } = getImageProps({
        src: desk,
        alt: '',
        width: 1920,
        height: 1080,
        sizes: '100vw',
        unoptimized: isExternal(desk),
        priority: true,
      });
      picture = (
        <picture className="hero-media">
          {mob ? <source media="(max-width: 1099px)" srcSet={mobSrcSet} /> : null}
          <img {...deskProps} alt="" style={undefined} />
        </picture>
      );
    }
    return (
      <div className="hero-banner">
        {picture}
        <div className="wrap hero-inner">{copy}</div>
      </div>
    );
  }
  const imgs = (s.images || []).filter((i) => i && i.src);
  const showImgs = s.layout !== 'text-only' && imgs.length > 0;
  return (
    <div className={`wrap hero hero-${s.layout || 'text-left'}`}>
      {copy}
      {showImgs ? (
        <div className="shelf" style={{ height: `clamp(240px, 36vw, ${Number(s.imageHeight) || 440}px)` }}>
          {imgs.map((im, i) => (
            <div className="hs" key={i} style={{ height: `${Number(im.height) || 80}%` }}>
              <img src={im.src} alt="" data-depth={(-0.03 - (i % 3) * 0.02).toFixed(2)} />
              <i />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Facts({ s }) {
  return (
    <div className="wrap">
      <div className={`facts facts-${s.layout || 'row'}`}>
        {(s.items || []).map((f, i) => (
          <div key={i}><b>{f.value}</b><span>{f.label}</span></div>
        ))}
      </div>
    </div>
  );
}

function Featured({ s }) {
  return <FeaturedCarousel slides={s.slides || []} />;
}

function Categories({ s }) {
  return (
    <div className="wrap">
      <Head s={s} />
      <div className={`cg cg-${s.layout || 'cards'}`}>
        {(s.items || []).map((c, i) => {
          const inner = (
            <>
              {s.layout !== 'text' ? (
                c.image ? (
                  <Image
                    src={c.image}
                    alt=""
                    width={s.layout === 'tiles' ? 400 : 120}
                    height={s.layout === 'tiles' ? 300 : 120}
                    unoptimized={isExternal(c.image)}
                  />
                ) : (
                  <span className="ph" aria-hidden="true">{(c.name || '').slice(0, 1)}</span>
                )
              ) : null}
              <div className="cat-b">
                <b>{c.name}</b>
                {c.desc ? <span>{c.desc}</span> : null}
                {c.link && s.linkLabel ? <em>{s.linkLabel}</em> : null}
              </div>
            </>
          );
          if (!c.link) return <div className="cat" key={i}>{inner}</div>;
          return (
            <CategoryLink className="cat" key={i} href={c.link} filter={c.filter}>
              {inner}
            </CategoryLink>
          );
        })}
      </div>
    </div>
  );
}

function Products({ s }) {
  return <RangeSection s={s} />;
}

function Lists({ s }) {
  const L = (items) => (
    <ul className="ls">
      {(items || []).map((it, i) => (
        <li key={i}><b>{it.title}</b>{it.text ? <span>{it.text}</span> : null}</li>
      ))}
    </ul>
  );
  return (
    <div className="wrap">
      <Head s={s} />
      <div className={`lists lists-${s.layout || 'two-column'}`}>
        <div>{s.leftTitle ? <h3>{s.leftTitle}</h3> : null}{L(s.leftItems)}</div>
        <div>{s.rightTitle ? <h3>{s.rightTitle}</h3> : null}{L(s.rightItems)}</div>
      </div>
    </div>
  );
}

function Text({ s }) {
  const paras = String(s.body || '').split(/\n\s*\n/).filter((p) => p.trim());
  const side = s.layout !== 'single' && (s.side || []).length > 0;
  return (
    <div className="wrap">
      <Head s={{ ...s, subtitle: '' }} />
      <div className={`txt ${side ? 'txt-side' : ''}`}>
        <div className="prose">{paras.map((p, i) => <p key={i}>{p}</p>)}</div>
        {side ? (
          <dl className="side">
            {s.side.map((r, i) => (<div key={i}><dt>{r.label}</dt><dd>{r.value}</dd></div>))}
          </dl>
        ) : null}
      </div>
    </div>
  );
}

function Table({ s }) {
  return (
    <div className="wrap">
      <Head s={s} />
      <div className="tbl">
        {(s.rows || []).map((r, i) => (
          <div className="tr" key={i}>
            <span className="tc">{r.code}</span>
            <span className="tn">{r.name}</span>
            <span className="tv">{r.variant}</span>
            <span className="ts">{r.size}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Cta({ s, site }) {
  return (
    <div className="wrap">
      <div className={`cta cta-${s.layout || 'boxed'}`}>
        <div>{s.title ? <h2>{s.title}</h2> : null}{s.subtitle ? <p className="sub">{s.subtitle}</p> : null}</div>
        {s.buttonLabel ? (
          <a className="btn btn-a" href={s.buttonLink || site.amazonStore || '#'} target="_blank" rel="noopener">{s.buttonLabel}</a>
        ) : null}
      </div>
    </div>
  );
}

function Enquiry({ s, site }) {
  const c = site.contact || {};
  const hasContact = Boolean(c.whatsappDisplay || c.email || c.deliveryNote);
  return (
    <div className={`wrap enq enq-${s.layout || 'split'}`}>
      <div>
        <h2>{s.title}</h2>
        {s.subtitle ? <p className="sub">{s.subtitle}</p> : null}
        {hasContact ? (
          <div className="contact">
            {c.whatsappDisplay ? <div><b>WhatsApp</b><span>{c.whatsappDisplay}</span></div> : null}
            {c.email ? <div><b>Email</b><span>{c.email}</span></div> : null}
            {c.deliveryNote ? <div><b>Delivery</b><span>{c.deliveryNote}</span></div> : null}
          </div>
        ) : null}
      </div>
      <EnquiryForm brand={site.brand} brandName={site.name} whatsapp={c.whatsapp} section={s} />
    </div>
  );
}

const RENDER = { hero: Hero, facts: Facts, featured: Featured, categories: Categories, products: Products, lists: Lists, text: Text, table: Table, cta: Cta, enquiry: Enquiry };

export default function Site({ site, preview = false }) {
  const t = site.theme || {};
  const style = {
    '--a': t.accent, '--a2': t.accentDark, '--tint': t.tint, '--ink': t.ink, '--body': t.body,
    '--f': `'${t.font || 'Inter'}', system-ui, sans-serif`, '--hw': t.headingWeight || 700,
    '--r': `${Number(t.radius ?? 18)}px`,
    '--btnr': t.buttonShape === 'square' ? '3px' : t.buttonShape === 'rounded' ? '10px' : '999px',
    '--max': `${Number(t.maxWidth) || 1200}px`,
  };
  const sections = (site.sections || []).filter((s) => s.visible !== false);
  const enq = sections.find((s) => s.type === 'enquiry');
  const enquiryId = enq ? enq.anchor || enq.id : 'enquiry';
  const menu = sections.filter((s) => yes(s.inMenu, false) && s.anchor);
  const nav = site.nav || {};
  return (
    <div className="site" style={style}>
      <link rel="stylesheet" href={fontHref(t.font)} />
      {yes(nav.show) ? (
        <nav className={`nav ${yes(nav.sticky) ? 'sticky' : ''}`}>
          <div className="wrap nv">
            <Link href="#top" aria-label={site.name}>
              {site.logo ? (
                <Image
                  src={site.logo}
                  alt={site.name}
                  width={120}
                  height={Number(site.logoHeight) || 40}
                  style={{ height: `${site.logoHeight || 36}px`, width: 'auto' }}
                  unoptimized={isExternal(site.logo)}
                  priority
                />
              ) : (
                <b className="wordmark">{site.name}</b>
              )}
            </Link>
            <div className="nl">
              {menu.map((m) => (<Link key={m.id} href={`#${m.anchor}`}>{m.menuLabel || m.title || m.anchor}</Link>))}
              {nav.amazonLabel && site.amazonStore ? <a href={site.amazonStore} target="_blank" rel="noopener">{nav.amazonLabel}</a> : null}
              {nav.cta ? <Link className="btn btn-a" href={`#${enquiryId}`}>{nav.cta}</Link> : null}
            </div>
          </div>
        </nav>
      ) : null}
      <main id="top">
        {sections.map((s) => {
          const C = RENDER[s.type];
          if (!C) return null;
          return (
            <section
              key={s.id}
              id={s.anchor || s.id}
              className={`band t-${s.type} bg-${s.background || 'white'} pad-${s.padding || 'normal'}${s.type === 'hero' && s.layout === 'banner' ? ' band-banner' : ''}`}
              aria-label={s.ariaLabel || undefined}
              aria-roledescription={s.type === 'featured' ? 'carousel' : undefined}
            >
              <C s={s} site={site} enquiryId={enquiryId} />
            </section>
          );
        })}
      </main>
      <footer className="foot">
        <div className="wrap ft">
          {site.logo ? (
            <Image
              src={site.logo}
              alt={site.name}
              width={100}
              height={Math.max(20, (site.logoHeight || 36) - 6)}
              style={{ height: `${Math.max(20, (site.logoHeight || 36) - 6)}px`, width: 'auto' }}
              unoptimized={isExternal(site.logo)}
            />
          ) : (
            <b>{site.name}</b>
          )}
          {site.footer?.text ? <span>{site.footer.text}</span> : null}
          {yes(site.footer?.showAmazon) && site.amazonStore ? <a href={site.amazonStore} target="_blank" rel="noopener">Amazon.ae store</a> : null}
        </div>
      </footer>
      {!preview ? <Parallax /> : null}
    </div>
  );
}
