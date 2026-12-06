import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'DigitaLizard | 50,000+ Live Channels in 4K & Full HD';
const description =
  'DigitaLizard IPTV channel line-up: 50,000+ live channels and 200,000+ films & series in 4K & Full HD for sport, news, kids and world TV, with a full EPG.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & library"
        title="50,000+ live channels and 200,000+ titles on demand"
        lead="DigitaLizard files its line-up by type and by country, so live sport, news, children’s TV and world packages are never far from the start screen. Every [plan](/pricing/) includes all of it in 4K or Full HD, guide data included."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="The line-up exactly as a player app shows it" id="gallery-title">
            Each capture was taken in a player app signed in to the service: live games beside the guide, network and local stations, premium drama, kids’ channels and the film library. Filter by type, scroll sideways and open any card at full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Ready to watch these channels on your own screen?</p>
              <p>Pick a <Link href="/pricing/">plan</Link>, or check your <Link href="/devices/">device</Link> first.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is organised" title="Five areas behind one login" id="groups-title">
            Channel names and packages change over time, so rather than print a list that would soon be stale, this is how the line-up is arranged. After one particular channel? [Ask us](/contact/) or look for it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame media-frame--tilt">
              <Image src="/images/sections/dz-world-reel.webp" alt="Illustration of a globe connecting the USA, Canada and Europe to channels from every region, for Digital Lizard IPTV viewers" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture & guide" title="What you will see on screen" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Plenty of channels and titles stream in 4K, the rest in Full HD. Your line and device set the ceiling, as the <Link href="/blog/fix-iptv-buffering/">buffering guide</Link> shows.</span></li>
              <li><Icon name="check" /> <span><strong>A programme guide that works.</strong> On-now and up-next for each channel in apps with EPG support. Guide looks empty? Try the <Link href="/support/troubleshooting/#empty-guide">quick EPG fix</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> Built to cope with busy evenings and big events. If one channel misbehaves, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to try.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Check that your favourite channel is on the list"
        text="Ask before you buy, or look for it yourself in a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'See DigitaLizard plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
