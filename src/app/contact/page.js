import Link from 'next/link';
import Icon from '@/components/Icon';
import { ContactForm } from '@/components/Forms';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'DigitaLizard | Contact Us: 24/7 WhatsApp, Free Trial & Setup Help';
const description =
  'DigitaLizard IPTV contact: a real person on WhatsApp 24/7 for a free trial, a channel check, setup help on any device, choosing a plan or reselling.';
const path = '/contact/';

export const metadata = buildMetadata({ title, description, path });

const expect = [
  { icon: 'clock', title: 'When we answer', text: `The team is online ${facts.supportHours || 'as often as possible'}, including weekends and public holidays.` },
  { icon: 'search', title: 'Answers right now', text: 'Many fixes are already written down in the support centre and the FAQ.', href: '/support/', cta: 'Search the help articles' },
  { icon: 'doc', title: 'What to include', text: 'Your device model, the player app and a photo of any error message. Those three details usually settle it in one reply.' },
];

export default function ContactPage() {
  const crumbs = [{ name: 'Contact', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'ContactPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Contact"
        title="Talk to the DigitaLizard team"
        lead="WhatsApp is the fastest route to DigitaLizard, day or night. Ask about [plans](/pricing/), check a channel, request a [free trial](/free-trial/) or get help with [setup](/installation/)."
      />

      <section className="section">
        <div className="container contact-grid">
          <ContactForm />
          <div className="contact-side">
            <div className="card contact-card contact-card--wa">
              <div className="icon-badge"><Icon name="whatsapp" /></div>
              <h2>Chat on WhatsApp</h2>
              <p>No form needed: open a conversation straight away.</p>
              <WhatsAppButton message={whatsappMessages.general} block>Chat on WhatsApp</WhatsAppButton>
            </div>
            {site.contact.email && (
              <div className="card contact-card">
                <div className="icon-badge"><Icon name="mail" /></div>
                <h2>Email</h2>
                <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
              </div>
            )}
            {expect.map((e) => (
              <div key={e.title} className="card card--quiet contact-tip">
                <Icon name={e.icon} />
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  {e.href && <Link href={e.href} className="text-link">{e.cta} <Icon name="arrow" /></Link>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
