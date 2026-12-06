import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import ComparisonTable from '@/components/ComparisonTable';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { pricingConfig, resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'DigitaLizard | Best IPTV Subscription: Plans from $35, 4K';
const description =
  'DigitaLizard IPTV plans from $35: 50,000+ live channels, 200,000+ films & series, 4K & Full HD, EPG, 1–3 screens, free trial and a 5-day refund window.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  const from = formatMoney(lowestPlanPrice(1));
  const jump = [
    { href: '#all-plans', n: '1', label: 'Plans', sub: `From ${from}` },
    { href: '#builder', n: '2', label: 'Plan builder', sub: 'Two quick choices' },
    { href: '#compare', n: '3', label: 'Compare', sub: 'Side by side' },
    { href: '#trial', n: '4', label: 'Free trial', sub: 'Nothing to pay' },
  ];

  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="The best IPTV subscription for your screens: DigitaLizard pricing"
        lead="All DigitaLizard plans open the same door: 50,000+ [live channels](/channels/), a library of 200,000+ films and series, 4K and Full HD, the programme guide, [setup guides](/installation/) and WhatsApp help around the clock. Your only decisions are how many screens and for how long; the longer the plan, the lower the monthly cost."
      >
        <nav className="jump jump--four" aria-label="On this page">
          {jump.map((j) => (
            <a key={j.href} href={j.href} className="jump__item">
              <span className="jump__n">{j.n}</span>
              <span className="jump__label">{j.label}</span>
              <span className="jump__sub">{j.sub}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="All plans" title="Plans for one, two or three screens" id="all-title">
            Change the screen count and every price follows. Two screens cost 10% less than buying two single-screen plans.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="builder" aria-labelledby="builder-title">
        <div className="container">
          <SectionHead eyebrow="Plan builder" title="Would you rather build it step by step?" id="builder-title">
            Choose screens first, months second. The total, the monthly cost and the WhatsApp message update with each tap, and the final button sends that exact plan and price to the team.
          </SectionHead>
          <PlanFinder headingLevel="h3" />
        </div>
      </section>

      <section className="section" id="compare" aria-labelledby="compare-title">
        <div className="container">
          <SectionHead eyebrow="Comparison" title="Every plan side by side" id="compare-title">
            What each length costs for one, two or three [screens streaming together](/faq/#plans).
          </SectionHead>
          {pricingConfig.deviceOptions.map((n) => (
            <div key={n} style={{ marginBottom: 40 }}>
              <h3>Plans for {n} screen{n > 1 ? 's' : ''}</h3>
              <ComparisonTable devices={n} />
            </div>
          ))}
        </div>
      </section>

      <section className="section section--alt" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Before you pay" title="See DigitaLizard on your TV before paying" id="inc-title">
              Tell the team your device and the channels you cannot live without, and trial access comes back on WhatsApp. No card needed and no obligation.
            </SectionHead>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Request a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Ask on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Planning to resell?</h3>
                <p>The <Link href="/reseller/">reseller program</Link> runs on credit packs from {formatMoney(resellerConfig.packages[0].price)} instead of retail plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Plan and payment questions" id="pfaq-title">
            Need something else? The [full FAQ](/faq/) also covers devices, setup and support.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Torn between two plans?"
        text="Tell us who watches and on which devices, and we will suggest the right one. Or start with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Open the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
