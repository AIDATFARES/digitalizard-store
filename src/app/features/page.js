import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'DigitaLizard | IPTV Features: 4K, TV Guide, VOD & 3 Screens';
const description =
  'DigitaLizard IPTV features: 50,000+ live channels, 200,000+ films & series in 4K & Full HD, EPG guide, Xtream, M3U & MAG logins, 1–3 screens, 24/7 help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV organised like a proper guide',
    text: 'Channels are filed by type and country, each with its logo and the programme on air right now. Hop between sport, news and entertainment with the remote and pin favourites to the top.',
    points: ['50,000+ live channels', 'On-now and up-next lines from the EPG', 'Favourites and history in most apps'],
    image: '/images/player/dz-hbo-lineup.webp',
    alt: 'DigitaLizard player showing a premium drama channel, its sister channels in a list and the guide times underneath',
    w: 1920,
    h: 865,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ films and series for the nights live TV cannot match',
    text: 'Films and series have sections of their own, with artwork and ratings on every tile. Episodes are sorted by season, and most players resume at the minute you left off.',
    points: ['Films and entire series', 'Posters, ratings and synopses', 'Resume playback in most apps'],
    image: '/images/player/dz-movie-library.webp',
    alt: 'DigitaLizard movies tab with poster tiles, sorted by date added, and a counter above 100,000 titles',
    w: 1920,
    h: 864,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login for the TV, the laptop and the phone',
    text: 'Put the player on every device at home. Your plan sets how many stream together, so a match, a drama and a cartoon can run in parallel.',
    points: ['1, 2 or 3 simultaneous screens', 'Smart TVs, sticks, MAG, phones and computers', 'A dedicated setup guide for each device'],
    image: '/images/sections/dz-device-lineup.webp',
    alt: 'Illustration of a TV, laptop, phone and streaming stick all running DigitaLizard',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What DigitaLizard IPTV gives you, in detail"
        lead="One DigitaLizard subscription combines live TV, an on-demand library, a programme guide and a choice of login types. Here is what each part means in daily use, so you know what you are buying before you compare [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features in every plan" id="all-features-title">
            All eight come with every [plan](/pricing/), whatever the length or the number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to sign in" id="login-title">
            We send whichever type fits your device. The [getting-started page](/support/getting-started/#what-you-receive) explains how they differ.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads groups, the guide and the film library in one pass, so most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly every player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and bound to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Test all of it on your own television"
        text="Request a [free trial](/free-trial/) or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
