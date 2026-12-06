import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'DigitaLizard | IPTV on Firestick, Smart TV, MAG, Phone & PC';
const description =
  'DigitaLizard IPTV works on Firestick, Samsung & LG TVs, Android TV, Apple TV, MAG, iPhone, Android, Windows & Mac, with Xtream, M3U or MAG login and 4K.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="Every device that runs DigitaLizard"
        lead="DigitaLizard IPTV plays inside player apps, so nearly any recent TV, stick, set-top box, phone, tablet or computer can run it. Find yours below, see which app store it uses and open the [setup guide](/installation/). A single plan covers them all; the screen count only limits how many play at the same moment."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Don’t see your device? Anything that can run a player reading Xtream Codes or an M3U playlist should do the job. <Link href="/contact/">Ask the team</Link> before ordering, or read how the{' '}
            <Link href="/support/getting-started/#what-you-receive">three login types</Link> differ.
          </p>
        </div>
      </section>
      <CtaBand
        title="Not sure which device to use?"
        text="Tell the [DigitaLizard team](/contact/) what is connected to your TV and we will point you to the smoothest option. The [login guide](/support/getting-started/#what-you-receive) compares the choices as well."
        primary={{ href: '/installation/', label: 'Browse the install guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
