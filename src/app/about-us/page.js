import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'DigitaLizard | About Us: 4K IPTV with Real People Behind It';
const description =
  'DigitaLizard (Digitalizard, Digital Lizard IPTV) is a 4K IPTV service for the USA, Canada & Europe with 50,000+ channels, a free trial and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Open books', text: 'Prices, setup guides and [policies](/terms-of-service/) are all public, so you choose with the full picture.' },
  { icon: 'devices', title: 'Use what you own', text: 'DigitaLizard works on the [devices already at home](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) covers a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'Real replies', text: 'Your message reaches a team member who looks at your real setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="Who is behind DigitaLizard"
        lead="DigitaLizard (also written Digitalizard or Digital Lizard IPTV) is a [4K IPTV service](/features/), built to be the best IPTV subscription for people who want live TV, sport and films on their own schedule, with no cable contract, no satellite dish and no technical background needed."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/dz-world-reel.webp" alt="Illustration of a globe linking the USA, Canada and Europe to channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What the service does</h2>
            <p>
              Live channels and an on-demand library travel to you over your home internet, in up to 4K. You put a player on a <Link href="/devices/">device you already own</Link>, enter the login we send, and the full line-up appears, sorted by type and country.
            </p>
            <h2>The idea behind the name</h2>
            <p>
              Homes rarely share one screen anymore: a match in the lounge, a drama on a tablet, the news on a phone, often at once. The name says what we aim for, digitalize your TV, and the service follows from it: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and help that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="DigitaLizard in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="How we like to work" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Built for the USA, Canada and Europe</h2>
          <p>
            DigitaLizard is aimed at viewers in the USA, Canada and Europe. The line-up holds national and local channels from those regions plus packages from the rest of the world. Looking for something specific? Open the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>Room for resellers</h2>
          <p>
            Independent sellers can offer DigitaLizard to their own clients through the <Link href="/reseller/">reseller program</Link>, with a personal panel, credit packs and prices of their choosing.
          </p>
          <h2>Respecting content owners</h2>
          <p>
            DigitaLizard keeps a published <Link href="/dmca/">copyright policy</Link> and responds to valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want to talk to the DigitaLizard team?" text="Write to us on WhatsApp before you buy. Many answers already sit in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
