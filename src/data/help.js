/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'DigitaLizard | Getting Started: Ordering, Login & First Setup',
    metaDescription: 'DigitaLizard getting started: choose a plan, receive your Xtream, M3U or MAG login, install a player and open 50,000+ channels in 4K. 24/7 WhatsApp help.',
    intro: 'Everything for day one, from choosing a plan to the first channel on screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Pick your screens and plan length on the [pricing page](/pricing/) or fill in the [order form](/order/). Both open WhatsApp with your choice already written, so all you do is press send.',
          'A team member replies in the chat, confirms the price and the payment method, then switches your line on. Nothing is charged on this website.',
        ],
      },
      {
        slug: 'what-you-receive',
        title: 'Which login you will receive',
        body: [
          'You get one of three kinds of login: **Xtream Codes** (a server address, a username and a password), an **M3U playlist link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes is the smoothest option in most modern players, because it brings the channel groups, the programme guide and the film library in one step. An M3U link works almost everywhere but can lack the guide, and a MAG portal is only for MAG hardware. If you are unsure which one suits your app, ask the team before you install anything.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'DigitaLizard plays inside third-party player apps. Which one is best depends on your device, so the team names a player that currently runs well on your exact model.',
          'Once it is installed, follow the [guide for your device](/installation/). The player may sit on several devices; your plan only limits how many stream at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Type the details exactly as sent. Logins are case-sensitive, and a trailing space triggers an error. The first sync loads the channel list and the guide, which can take a minute or two.',
          'When it finishes, star the channels you watch daily so they rise to the top of your list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you want to check. It opens WhatsApp with those answers ready to send.',
          'The team replies with trial access. It costs nothing, and you choose a plan only if the picture convinces you. The [plan guide](/blog/choose-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'DigitaLizard | Troubleshooting: Buffering, Login & Guide Fixes',
    metaDescription: 'DigitaLizard troubleshooting: quick fixes for buffering, a rejected login, an empty TV guide, a dead channel and a crashing app. 24/7 WhatsApp help.',
    intro: 'Quick fixes for the problems we meet most. If none works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then try a network cable instead of Wi-Fi. Pause downloads, game updates and other streams in the house.',
          'Also confirm you are inside your plan’s screen limit, since a phone or second TV left playing still counts. The [buffering guide](/blog/fix-iptv-buffering/) covers every check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player refuses the login',
        body: [
          'Retype the details by hand. Watch for capital letters, the digit 0 against the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send a photo of it to the [team](/contact/). We can check your line and issue the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The programme guide is blank',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Look for “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'Some players only load the guide through an Xtream Codes login. If you use an M3U link, ask us whether switching login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'One channel does not play',
        body: [
          'Open two or three others. If they work, the fault is limited to that channel, so send us its exact name and group.',
          'If nothing plays, restart the player and the router, then follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual cause.',
          'Still crashing? Reinstall the player, or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'DigitaLizard | Billing Help: Renewals, Extra Screens & Refunds',
    metaDescription: 'DigitaLizard billing help: how renewals, extra screens and the 5-day refund window work. Plans start at $35 for 1 to 3 screens and never renew by themselves.',
    intro: 'Renewals, upgrades, refunds and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew automatically, because this website holds no card details. Message the team before your plan ends and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan details to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault stops you watching and support cannot fix it within 5 days of purchase, you may ask for a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is for your own household. Do not post it online or hand it to outsiders: shared lines can be suspended, and extra viewers eat into your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
