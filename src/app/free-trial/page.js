import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'DigitaLizard | Free IPTV Trial: Test 4K Channels on Your TV';
const description =
  'DigitaLizard IPTV free trial: test live channels, the EPG and the 4K picture on your own TV and connection before paying. No card, just ask on WhatsApp.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Fill in four short fields', text: 'Your device, your player and the channels you want to test. About a minute of typing.' },
  { icon: 'whatsapp', title: 'Hit send', text: 'WhatsApp opens with your answers already written. You only press send.' },
  { icon: 'play', title: 'Watch, then choose', text: 'We reply with trial access. Judge the picture on your own screen and line.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Test DigitaLizard IPTV free on your own TV"
        lead="The only test that matters happens in your own living room: your TV, your broadband and the channels you truly watch. DigitaLizard offers a free trial on request with no card and no commitment. Choose a [plan](/pricing/) afterwards, and only if you are happy."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">Your trial in three steps</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Make the test count: skim the <Link href="/blog/choose-iptv-plan/">plan guide</Link> and your device’s <Link href="/installation/">setup guide</Link> first.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">About the trial</span>
            <h2 id="tfaq-title">Free trial questions</h2>
            <p>Another question? <Link href="/contact/">Reach the team</Link> whenever you like.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
