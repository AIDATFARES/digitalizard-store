import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'DigitaLizard IPTV on Firestick & Fire TV: fetch a player from the Amazon Appstore, add your login and open 50,000+ channels in up to 4K. Short steps.',
  'android-tv': 'DigitaLizard on Android TV & Google TV: install a Google Play player, sign in and bring live TV and 200,000+ films and series to the big screen.',
  'samsung-tv': 'DigitaLizard on a Samsung Smart TV, no extra box: choose a player in Samsung Apps, link your playlist and watch in 4K with the full EPG.',
  'lg-tv': 'DigitaLizard on an LG Smart TV: add a webOS player, connect your playlist and stream live sport, news and films with no extra hardware. Fixes inside.',
  'apple-tv': 'DigitaLizard (Digital Lizard IPTV) on Apple TV: pick a player in the App Store, sign in with the Siri Remote and enjoy live channels and 4K films on tvOS.',
  mag: 'DigitaLizard on a MAG box: send the MAC address, enter the portal URL, restart and the channels load with the EPG. Error fixes and 24/7 WhatsApp help.',
  iphone: 'DigitaLizard on iPhone & iPad: install a player, sign in and carry live TV and series with you, then AirPlay to the TV at home. Quick setup.',
  android: 'DigitaLizard on Android phones & tablets: get a Google Play player, sign in, watch live TV and films on the move or cast them to your TV.',
  windows: 'DigitaLizard on a Windows PC: watch live TV and 4K films through a Microsoft Store player or VLC with your M3U link. Steps and quick fixes.',
  mac: 'DigitaLizard on a Mac: make a MacBook or iMac a TV with a native player or VLC, 50,000+ live channels and 200,000+ titles. Easy steps.',
};

const guideTitle = (name) => {
  const long = `DigitaLizard | How to Install IPTV on ${name} – Easy Guide`;
  return long.length <= 65 ? long : `DigitaLizard | Install IPTV on ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `DigitaLizard setup guide for ${g.device.seoName || g.device.name}: add a player, enter your login and start watching, with 24/7 WhatsApp help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Install guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Install guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Go to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Guide me on WhatsApp
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Before you start</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>DigitaLizard on {g.device.short}, step by step</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>Common {g.device.short} problems</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} FAQ</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Need a hand?</p>
              <p style={{ marginBottom: 16 }}>Message your device model and a photo of the screen, or search the <Link href="/support/">support centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Useful pages</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#what-you-receive">Which login you get</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready to watch on ${g.device.short}?`}
        text="Pick a [DigitaLizard plan](/pricing/) or [request a free trial](/free-trial/). Your login arrives on WhatsApp as soon as the line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Message the DigitaLizard team"
      />
    </>
  );
}
