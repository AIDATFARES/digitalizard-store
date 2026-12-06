export const faqCategories = [
  {
    id: 'basics',
    title: 'About DigitaLizard',
    items: [
      { q: 'What is DigitaLizard IPTV?', a: 'DigitaLizard is an IPTV subscription: television that reaches you over your internet connection instead of a cable or satellite feed. Live channels and a film and series library play inside a player app on your TV, stick, phone or computer. You enter one login and the whole line-up appears. Each common device has its own [setup guide](/installation/).' },
      { q: 'Is it written Digitalizard or Digital Lizard?', a: 'The brand is written DigitaLizard, and people also type Digitalizard, Digital Lizard or Digital Lizard IPTV when they look for it. They all lead to this website and this service. The name comes from one idea: digitalize your TV.' },
      { q: 'What does a subscription include?', a: 'Every plan includes 50,000+ live channels and 200,000+ films and series, grouped by country and category, in 4K and Full HD, plus an EPG programme guide. The [channels page](/channels/) shows how the line-up is organised.' },
      { q: 'Do I need a dish, an aerial or a set-top box?', a: 'No. DigitaLizard runs only over your broadband. You need a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Can I test it before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can judge the picture on your own TV and line first.' },
      { q: 'Which regions is DigitaLizard made for?', a: 'It is built for homes in the USA, Canada and Europe, and the line-up carries channels from every part of the world. Living elsewhere? [Ask the team](/contact/) and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan last?', a: 'Plans run for 3, 6 or 12 months, and each can have 1, 2 or 3 screens playing at the same time. The [pricing page](/pricing/) lists every price with its cost per month.' },
      { q: 'What counts as a screen?', a: 'One screen is one device playing at a given moment. You may install the app on as many devices as you like; the plan decides how many of them can stream together.' },
      { q: 'Is a two-screen plan cheaper than buying two plans?', a: 'Yes. A two-screen plan costs 10% less than two one-screen plans of the same length, which suits families sharing one subscription.' },
      { q: 'Can I add a screen or extend later?', a: 'Normally yes. [Contact us](/contact/) with your current plan and the team will explain how to add a screen or renew.' },
      { q: 'Will my card be charged automatically?', a: 'No. This website stores no card details, so nothing renews on its own. You decide when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can run DigitaLizard?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) has the details.' },
      { q: 'Which player app should I use?', a: 'It depends on the device. When you order, the team suggests a player that behaves well on your model right now, and the [login guide](/support/getting-started/#what-you-receive) explains what each kind of app needs.' },
      { q: 'Does it work abroad?', a: 'Yes. Your login works on any internet connection, at home or travelling, as long as you stay within the screens your plan allows.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How do I receive my login?', a: 'After your order is confirmed, the team sends Xtream Codes details, an M3U playlist link or a MAG portal address on WhatsApp. The [getting-started page](/support/getting-started/) compares the three.' },
      { q: 'Is the setup hard?', a: 'No. Install a player, type in the details and wait for the first load. Each [setup guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is there a TV guide?', a: 'Yes. The electronic programme guide (EPG) is included and appears in apps that support it, showing what is on now and next. If it looks empty, see the [guide fix](/support/troubleshooting/#empty-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your selection from the [pricing page or the order form](/order/). The team confirms payment options and activates your line in the WhatsApp chat. This website never takes a payment.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you can ask for a refund. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast should my internet be?', a: 'Plan on roughly 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A cable to the router is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) walks through every check.' },
      { q: 'One channel will not load. What should I do?', a: 'Try two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). The [troubleshooting page](/support/troubleshooting/) lists more fixes.' },
      { q: 'When can I reach support?', a: 'Any time. A real person answers WhatsApp messages 24/7 about installation, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. Testing DigitaLizard costs nothing and no card details are requested. The team sends your trial access on WhatsApp.' },
  { q: 'What should I look at during the trial?', a: 'Check live channels, the programme guide and the picture on your own device and connection. List the channels you care about in the form, and see the [plan guide](/blog/choose-iptv-plan/) for other things worth testing.' },
  { q: 'What happens when the trial is over?', a: 'You pay nothing. If you liked it, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I trial on a MAG box?', a: 'Yes. Select “MAG portal” in the form, then send the MAC address from the sticker under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit pays for one month of service on one client connection. A 12-month single-screen line takes 12 credits; a 3-month two-screen line takes 6.' },
  { q: 'Who decides my clients’ prices?', a: 'You do. Charge what your market accepts. The [profit calculator](/reseller/#calculator) gives a quick estimate of your margin.' },
  { q: 'How do I get panel access?', a: 'Choose a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before I buy credits?', a: 'Yes. Ask for a demo on WhatsApp and the team will show how lines are created and renewed.' },
  { q: 'Who looks after my clients?', a: 'You are the first contact for your clients. DigitaLizard supports you, the reseller, on WhatsApp 24/7, and your clients can use the free public [setup guides](/installation/).' },
];
