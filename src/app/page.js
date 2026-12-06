import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterReel from '@/components/PosterReel';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'DigitaLizard | Premium 4K IPTV for the USA, Canada & Europe';
const description =
  'DigitaLizard IPTV (also Digitalizard, Digital Lizard): the best IPTV subscription for 4K, 50,000+ channels, 200,000+ films & series. Free trial.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: plain split, copy on the left and a real player screenshot on the right */}
      <section className="hero-wall" aria-labelledby="hero-title">
        <div className="container hero-wall__inner">
          <div className="hero-wall__copy">
            <p className="hero-wall__pill">
              <b>4K</b> {homeFrom ? `Plans from ${homeFrom}` : 'Official DigitaLizard website'}
            </p>
            <h1 id="hero-title">
              DigitaLizard – The Premier IPTV Provider for the USA, Canada, and Europe
            </h1>
            <p className="lead">
              Digitalize the TV you already own. DigitaLizard turns your Smart TV, stick or phone into a front door for <Link href="/channels/">50,000+ live channels</Link> and 200,000+ films and series, in up to 4K and backed by 99.9% server uptime. Pick a <Link href="/devices/">supported device</Link>, follow its <Link href="/installation/">setup guide</Link> and you are watching in minutes, with no dish and no cable box.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                Explore subscription plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Get a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="hero-wall__points">
              <li><Icon name="spark" /> Up to 4K</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp</li>
            </ul>
          </div>
          <figure className="hero-wall__fig">
            <Image
              src="/images/hero/dz-hero-pixel-wall.webp"
              alt="A hand pointing a remote at a wall of television tiles, one for every channel and title on DigitaLizard"
              width={2048}
              height={1392}
              sizes="(max-width: 900px) 100vw, 560px"
              priority
              unoptimized
            />
          </figure>
        </div>
      </section>

      {/* Spec sheet of confirmed facts */}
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

      {/* Movies & series poster reel */}
      <section className="section" aria-labelledby="reel-title">
        <div className="container">
          <SectionHead eyebrow="On demand" title="Films and series, shelf after shelf" id="reel-title">
            More than 200,000 titles sit behind the live channels. A small sample of the artwork is drifting past below; inside the player every poster opens a synopsis, a rating and a play button.
          </SectionHead>
        </div>
        <PosterReel />
      </section>

      {/* Plans */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Choose how long and how many screens" id="plans-title">
            Whichever you pick, the best IPTV subscription is the one that fits your home: every plan opens the whole [channel line-up](/channels/), the film and series library, 4K and Full HD streams, the EPG and [round-the-clock support](/support/). Longer plans cost less per month.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From order to first channel in three moves" id="how-title">
            No installer, no antenna and no hardware to rent. A [supported device](/devices/) and a home broadband line are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="Inside the player that runs DigitaLizard" id="gallery-title">
            Unedited captures from player apps: live sport with its fixtures, local network stations, premium drama, kids’ channels and film libraries. One [DigitaLizard plan](/pricing/) unlocks all of it, and the [channels page](/channels/) shows how the groups are organised.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Ready to watch these channels on your own screen?</p>
              <p>See the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link>, or ask whether a channel you follow is on the list.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Sport, cinema, news and family TV in tidy sections" id="cats-title">
            Each type of programme has its own home in the menu, so tonight’s fixture or the next episode is a couple of clicks from the start screen.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Plan builder */}
      <section className="section section--alt" id="build" aria-labelledby="build-title">
        <div className="container">
          <div className="build-intro">
            <Reveal>
              <span className="eyebrow">Plan builder</span>
              <h2 id="build-title">Count the screens in your home, then build the plan</h2>
              <p className="lead">
                With two or three screens, the match can run in the lounge, a series in the bedroom and a cartoon on a tablet, all on one DigitaLizard login. Set your combination below and send it to the team in one tap.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens cost 10% less than two separate single-screen plans</span></li>
                <li><Icon name="check" /> <span>Install the app on any number of devices; the plan limits how many play together</span></li>
                <li><Icon name="check" /> <span>Not sure? Our <Link href="/blog/choose-iptv-plan/">plan-choosing guide</Link> does the arithmetic</span></li>
              </ul>
            </Reveal>
            <Reveal className="build-intro__media">
              <div className="media-frame media-frame--tilt">
                <Image
                  src="/images/sections/dz-three-screens.webp"
                  alt="Illustration of one DigitaLizard login playing on a TV, a laptop and a phone together"
                  width={1200}
                  height={800}
                  sizes="(max-width: 900px) 100vw, 540px"
                />
              </div>
            </Reveal>
          </div>
          <PlanFinder />
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Runs on the screens already in your home" id="devices-title">
            DigitaLizard IPTV works on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers. Each one has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Every supported device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--alt" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Build your own IPTV business with DigitaLizard</h2>
              <p className="lead">
                Buy credits in bulk, create client lines from your panel and set your own retail price. One credit equals one month of one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">See the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and follow client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the DigitaLizard team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Name spellings */}
      <section className="section" aria-labelledby="name-title">
        <div className="container">
          <SectionHead eyebrow="The name" title="DigitaLizard, Digitalizard or Digital Lizard IPTV?" id="name-title">
            All three spellings point to the same service: this website. The idea behind the name is simple, digitalize your TV, and our aim is to be the #1 IPTV service for people who want it done properly. Whether you search for Digitalizard IPTV or Digital Lizard IPTV, you will find the same [plans](/pricing/), the same [channels](/channels/) and the same [support team](/support/).
          </SectionHead>
        </div>
      </section>

      {/* FAQ: heading on the left, questions on the right */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Questions people ask before they join" id="faq-title">
              Short answers to what we hear most. The [full FAQ](/faq/) and the [support centre](/support/) go deeper.
            </SectionHead>
            <div className="faq-foot">
              <p>Something else on your mind?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Long reads on getting the most from IPTV" id="blog-title">
            Two practical articles from the DigitaLizard team. Browse them on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Digitalize your evening: the line-up is ready"
        text="Pick a plan now, or [ask for a free trial](/free-trial/) and see the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'View DigitaLizard plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
