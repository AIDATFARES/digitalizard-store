import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { allFaq, faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'DigitaLizard | IPTV FAQ: Free Trial, 4K, Screens, Devices & Refunds';
const description =
  'DigitaLizard IPTV FAQ (also searched as Digitalizard): free trial, 50,000+ channels, 4K, 1–3 screens, devices, Xtream, M3U & MAG logins, payment, refunds.';
const path = '/faq/';

export const metadata = buildMetadata({ title, description, path });

export default function FaqPage() {
  const crumbs = [{ name: 'FAQ', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'FAQPage' }), breadcrumbLd(crumbs), faqLd(allFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="FAQ"
        title="DigitaLizard IPTV FAQ: plain answers"
        lead="What people ask most before and after they subscribe, grouped by topic. Longer fixes live in the [support centre](/support/)."
      >
        <nav aria-label="FAQ topics" className="chip-row">
          {faqCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="container faq-layout">
          {faqCategories.map((c, i) => (
            <div key={c.id} id={c.id} className="faq-group">
              <h2><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span> {c.title}</h2>
              <FaqAccordion items={c.items} defaultOpen={-1} />
            </div>
          ))}
          <p className="muted">
            Looking for steps? Every device has a <Link href="/installation/">setup guide</Link> of its own.
          </p>
        </div>
      </section>

      <CtaBand
        title="Your question is not here?"
        text="A real person replies on WhatsApp at any hour, or write through the [contact form](/contact/)."
        primary={{ href: '/free-trial/', label: 'Ask for a free trial' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
