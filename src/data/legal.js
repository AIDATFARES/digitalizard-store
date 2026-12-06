import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no customer
 * accounts, no tracking cookies, no payments on the site; the forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-06';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“DigitaLizard”, “we”, “us”)` : 'DigitaLizard (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what} — to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'DigitaLizard | Terms of Service: Orders, Screens & Fair Use',
    metaDescription: 'DigitaLizard IPTV terms of service: how orders and activation work, screen limits, household use, refunds and support, in plain English before you subscribe.',
    description: 'The rules that apply when you browse this website or subscribe to a DigitaLizard plan.',
    sections: [
      { h: '1. Who and what these terms cover', p: [`These terms apply to everyone who uses ${domain} and to every subscription supplied by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['DigitaLizard provides access to an internet television service. After your order is confirmed we send login details, which you type into a compatible player app made by someone else. We do not make, sell or control those apps.', 'Channels and on-demand titles change over time. If one channel matters a lot to you, ask [the team](/contact/) before paying or request a [free trial](/free-trial/).'] },
      { h: '3. Orders and payment', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare the message. No payment is taken on this website.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team explains the payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a fixed number of screens to play at the same time. You may install the player on more devices than that, but only the plan’s number can stream together.', 'The login is meant for your own household. Sharing it outside your home, selling it on or publishing it is not allowed, and lines used like that can be suspended. Resale is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Lawful use', p: ['You agree not to use the service for anything unlawful, not to disrupt it, not to record or redistribute streams and not to bypass technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service steady, but what you experience also depends on your internet line, your device and third-party apps, none of which we control. Uninterrupted access cannot be promised.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. The [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law permits, DigitaLizard is not responsible for indirect or consequential loss arising from use of the service. Your statutory consumer rights are not reduced.'] },
      { h: '10. Changes', p: ['These terms may be revised. The date at the top of this page shows the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Questions', p: [`For questions about these terms, reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'DigitaLizard | Privacy Policy: What We Keep and Why',
    metaDescription: 'DigitaLizard privacy policy: no accounts or tracking cookies, forms that only open WhatsApp, the subscription data we keep and how to use your data rights.',
    description: 'What this website and the DigitaLizard team collect, why, and what you can choose.',
    sections: [
      { h: '1. Who controls your data', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What this website collects', p: ['There are no customer accounts here, and form entries are not stored. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work in your browser and open WhatsApp with a message already written. Nothing leaves your device until you press send inside WhatsApp.', 'Our hosting provider may process routine technical data such as your IP address, browser type and the pages you request, in order to deliver the site securely.'] },
      { h: '3. Cookies and storage', p: ['We set no advertising or analytics cookies. One session flag in your browser remembers that you closed the WhatsApp tip. If this ever changes, this policy will be updated and consent requested where required.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your number, profile name and messages. We use them to answer you, process your order and give support. WhatsApp is operated by WhatsApp LLC / Meta, and its own privacy policy governs how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan, its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. How long we keep it', p: ['Subscription and support records are held for as long as they are needed to operate the service and meet legal obligations, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. It is shared only with providers required to run the service, or when the law demands it.'] },
      { h: '8. Your rights', p: [`To view, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you more rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'DigitaLizard | Refund Policy: 5-Day Technical Guarantee',
    metaDescription: 'DigitaLizard IPTV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for a refund. Steps and conditions in full.',
    description: 'When a DigitaLizard subscription qualifies for a refund and how to request one.',
    sections: [
      { h: '1. Before you order', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or specific channels before paying. A [free trial](/free-trial/) is available on request and prevents most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault prevents you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be fixed in that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To request a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When no refund is due', p: ['Refunds cover faults on our side that support cannot solve. They are normally not given when the cause is a connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it first', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are resolved quickly. Please give the team the chance to help before a refund is processed.'] },
      { h: '5. How money is returned', p: ['Approved refunds go back through the original payment method where possible. The time it takes depends on that method.'] },
      { h: '6. Your legal rights', p: ['Nothing in this policy limits the rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'DigitaLizard | DMCA & Copyright Policy: Notices & Counter-Notices',
    metaDescription: 'DigitaLizard DMCA and copyright policy: how rights holders send a notice, what it must contain, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise a copyright concern with DigitaLizard, and how counter-notices are handled.',
    sections: [
      { h: '1. Our position', p: ['DigitaLizard respects the rights of content owners and expects customers to do the same. We review each copyright notice and act on valid ones, which may include removing or disabling access to the material concerned.'] },
      { h: '2. How to send a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should include:`], list: ['A physical or electronic signature of the rights holder or a person authorised to act for them', 'The copyrighted work you believe is being infringed', 'The material or channel concerned, described clearly enough for us to locate it', 'Your full name, postal address, phone number and email address', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, you can send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['Subscriptions of users who infringe copyright more than once may be suspended or ended.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this website belong to their owners and appear only to describe [compatibility](/devices/). Their mention does not imply endorsement.'] },
    ],
  },
};
