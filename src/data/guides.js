import { devices } from './devices';

/**
 * Setup guides: one per supported device.
 * The steps are app-neutral on purpose: the DigitaLizard team tells each customer
 * which login type applies (Xtream Codes, M3U playlist or MAG portal) and which
 * player currently suits their hardware.
 */

const loginStep = {
  title: 'Enter your DigitaLizard login',
  body: 'Use the [login type](/support/getting-started/#what-you-receive) we sent: Xtream Codes (server address, username, password) or an M3U playlist link. Type slowly, because logins are case-sensitive and one stray space after the password is the most common reason for a “login failed” message.',
};

const firstLoadStep = {
  title: 'Let the first sync finish, then add favourites',
  body: 'The first sign-in downloads the channel list and the programme guide, which may take a minute or two. After that, open a group, start a channel and star the ones you watch most so they sit at the top of your list.',
};

const sharedRequirements = [
  'An active DigitaLizard plan or free trial, plus the login details sent to you on WhatsApp',
  'A stable internet connection (on a TV, a network cable is steadier than Wi-Fi)',
  'A little free storage on the device for one player app',
];

const sharedFixes = [
  {
    q: 'The player rejects my login',
    a: 'Type the details by hand instead of pasting them. Check capital letters, the digit 0 against the letter O, and that the server address begins with “http://” and ends with its port number. Still refused? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels stutter or buffer',
    a: 'Restart the device and router, use a cable if you can and pause large downloads on the network. Make sure you are inside the screen count of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) goes through each check in order.',
  },
  {
    q: 'The programme guide is empty',
    a: 'Guide data can land a few minutes after the first sign-in. If the grid stays blank, run “Refresh EPG” or “Update guide” in the settings. The [guide fix](/support/troubleshooting/#empty-guide) and the [troubleshooting page](/support/troubleshooting/) have more.',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick gives almost any TV with a free HDMI port access to DigitaLizard. You fetch one player from the Amazon Appstore, enter your [login](/support/getting-started/#what-you-receive) a single time, and the channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'On the Fire TV home screen, move to Find and select Search. Holding the microphone button and saying the player’s name works too.' },
      { title: 'Download the player', body: 'Open the app’s page, press Get or Download and wait for the button to change to Open. Unsure which player to choose? [Ask us](/contact/) first.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself down', a: 'Go to Settings → Applications → Manage Installed Applications, choose the player, then Clear cache and Force stop. Restart via Settings → My Fire TV → Restart. A nearly full stick is the usual culprit, so uninstall apps you do not use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and the NVIDIA Shield all install players straight from Google Play. Once signed in, DigitaLizard behaves like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Start Google Play', body: 'On Google TV, open the Apps tab and choose Search for apps. On older Android TV models, launch the Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team suggested (the [getting-started page](/support/getting-started/) explains how we choose), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on its splash screen', a: 'Open Settings → Apps, select the player and clear its cache and storage. Restart through Settings → System → Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have a store of their own with several IPTV players. Some accept your DigitaLizard login on the TV; others display a device code you activate on the player’s website. [LG owners](/installation/lg-tv/) follow a nearly identical route.',
    requirements: ['A Samsung Smart TV (Tizen) connected to the internet and signed in to a Samsung account'],
    steps: [
      { title: 'Go to Apps in Smart Hub', body: 'Press Home, move to Apps and use the magnifier to look for the player our team named.' },
      { title: 'Install and launch', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your DigitaLizard M3U link or Xtream details there. Other apps take the login on the TV. You can also pass the code to the [team](/contact/) to double-check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is not in the store', a: 'Store catalogues change with country and model year. Ask us for another app that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs use webOS and the LG Content Store. Install a player there and DigitaLizard streams directly on the set without another box. The procedure mirrors the one for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, shown as Apps on some models.' },
      { title: 'Install the player', body: 'Search for the player we recommended, choose Install and start it from the launcher bar once it finishes.' },
      { title: 'Register the TV or sign in', body: 'If the app shows a MAC address or device key, register it on the player’s website together with your DigitaLizard playlist. Otherwise type the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sports pictures look jerky', a: 'Switch off TruMotion (motion smoothing) in the picture menu and use a network cable if you can. The [buffering guide](/blog/fix-iptv-buffering/) explains why wired connections hold up better.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, DigitaLizard plays in an App Store player driven by the Siri Remote, one of the tidiest living-room setups. Guides for every other device live in the [setup guides hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running a current tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen, launch the App Store and pick Search.' },
      { title: 'Get the player', body: 'Find the player we suggested, choose Get and open it when the download completes.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or use Settings → System → Restart. If that fails, delete and reinstall the app, and [tell us](/contact/) if it keeps happening.' },
    ],
  },
  mag: {
    intro:
      'A MAG box does not use apps. It loads DigitaLizard from a portal that recognises the box by its MAC address. We attach the box to your plan and send a [portal address](/support/getting-started/#what-you-receive) for you to type into the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address printed on the sticker underneath the box (usually starting 00:1A:79)'],
    steps: [
      { title: 'Send the MAC address', body: 'Message the MAC address from the sticker to the DigitaLizard team [on WhatsApp](/contact/). We link it to your plan and reply with your portal URL.' },
      { title: 'Find the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Name Portal 1 “DigitaLizard”, type the portal URL exactly as sent and press OK.' },
      { title: 'Restart the box', body: 'Choose Restart portal or unplug the box for ten seconds. The DigitaLizard channel list loads during start-up.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at start-up', a: 'Compare the MAC address you sent with the sticker character by character, check the portal URL for typos and restart. The [login guide](/support/getting-started/#what-you-receive) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, DigitaLizard goes with you on iPhone and iPad: kitchen, garden or hotel room abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad running a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and let the player use data. Live TV uses plenty of it, so the [buffering guide](/blog/fix-iptv-buffering/) includes tips to keep consumption down.' },
    ],
  },
  android: {
    intro: 'Google Play carries many IPTV players for Android phones and tablets, so DigitaLizard can follow you wherever you have a [solid connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during playback to push the channel to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, use a dedicated IPTV player from the Microsoft Store or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) is nearly the same.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#what-you-receive) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to show the whole playlist. A dedicated IPTV player adds groups, favourites and the programme guide on top.' },
    ],
    troubleshooting: [
      { q: 'VLC only plays one channel', a: 'Open View → Playlist (Ctrl + L) to list every channel and move between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch DigitaLizard in a native Mac App Store player or open the playlist in VLC, as you would on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac running a recent macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your DigitaLizard login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#what-you-receive) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app from opening', a: 'Apps from outside the App Store may need approval in System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player suits ${d.short} best?`,
          a: 'Players change often, so the [DigitaLizard team](/contact/) names one that runs well on your exact model today. Ask on WhatsApp at any time.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Install the player on every device you own. How many can stream at once is set by the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
