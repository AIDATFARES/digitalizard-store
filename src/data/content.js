/** Marketing content blocks. Every claim in this file must stay accurate for DigitaLizard. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league by league', text: 'Weekend rounds, midweek European fixtures and international windows, each one placed in the guide before kick-off so you are never hunting for the right channel.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'Hockey, basketball, baseball and gridiron', text: 'Sports networks plus game-by-game channels in season. Open the group, find the matchup, press play.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fight nights', text: 'Race weekends, pay-per-view style cards and combat events are collected in their own groups on the days they air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A film library that keeps growing', text: 'Fresh releases, old favourites and genre shelves inside 200,000+ titles. Each carries a poster, a year and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Whole series, season by season', text: 'Series are split into seasons and episodes, so you can begin at the pilot or jump back to the episode you stopped on.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'Ultra HD shelves', text: 'Titles and channels in 4K have their own groups, with Full HD alternatives next to them for slower lines and older screens.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News that never signs off', text: 'International and national newsrooms on air around the clock, from the morning bulletin to breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and their local stations', text: 'Major networks and their regional affiliates grouped by city, each with what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music and lifestyle', text: 'Travel, food, nature, reality and music channels for the evenings when nothing big is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoon and junior channels sit in separate groups, and most player apps can lock them away from the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Animated and family films', text: 'Family-friendly features in the on-demand library, ready for rainy weekend afternoons.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Television from home, wherever home is', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, so bilingual households can switch language with a button.' },
];

export const steps = [
  { n: 1, title: 'Choose screens and months', text: 'Pick 1, 2 or 3 screens and a 3, 6 or 12-month term on the [pricing page](/pricing/). Prefer to look first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Send the choice on WhatsApp', text: 'Your selection becomes a ready-made message. Once payment is agreed, your [login details](/support/getting-started/#what-you-receive) arrive in the same chat.', href: '/order/', cta: 'Use the order form' },
  { n: 3, title: 'Sign in and press play', text: 'Open the [setup guide for your device](/installation/), type in the login and the channel list loads. If you get stuck, the team is online.', href: '/installation/', cta: 'Browse the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots supplied by the owner (D:/iptv img/player and /igg):
 * title bar cropped, upscaled to 1920px wide and served without re-compression.
 * Captions describe only what is visible; channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sports' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: 'Movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'dz-movies-wall': [1920, 953], 'dz-soccer-live': [1920, 951], 'dz-network-news': [1920, 955],
  'dz-network-lineup': [1920, 956], 'dz-gridiron-game': [1920, 959], 'dz-baseball-pitcher': [1920, 949],
  'dz-basketball-game': [1920, 952], 'dz-drama-scene': [1920, 951], 'dz-action-film': [1920, 951],
  'dz-family-film': [1920, 945], 'dz-pbs-kids': [1920, 865], 'dz-history-uk': [1920, 865],
  'dz-hbo-lineup': [1920, 865], 'dz-disney-junior': [1920, 865], 'dz-movie-library': [1920, 864],
  'dz-bbc-kids': [1920, 864], 'dz-sky-kids': [1920, 864],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'soccer', cat: 'sport', tag: 'Football', image: S('dz-soccer-live'), title: 'A live match beside its channel list', text: 'A football match playing in the preview window while the sports package listed on the left shows each fixture by name.' },
  { id: 'poster-wall', cat: 'vod', tag: 'Movies', image: S('dz-movies-wall'), title: 'Movie shelves with poster artwork', text: 'A film category displayed as a wall of posters, each tile carrying its title, with the long category list running down the side.' },
  { id: 'gridiron', cat: 'sport', tag: 'Gridiron', image: S('dz-gridiron-game'), title: 'Game-day channels for the gridiron', text: 'A football game from the line of scrimmage, with a replay package of numbered channels listed next to the picture.' },
  { id: 'hbo', cat: 'live', tag: 'Premium TV', image: S('dz-hbo-lineup'), title: 'A premium group with the guide below', text: 'A premium entertainment channel playing a drama scene, its sister channels in the list and the next two programmes underneath.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('dz-baseball-pitcher'), title: 'One channel for every ball game', text: 'A baseball package where each game has its own channel named by teams and start time, with a pitcher mid-delivery in the preview.' },
  { id: 'library', cat: 'vod', tag: 'Movies', image: S('dz-movie-library'), title: 'A library of over a hundred thousand titles', text: 'The movies tab of a player app, sorted by date added, with artwork tiles and a counter of everything in the category.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('dz-basketball-game'), title: 'Basketball, game by game', text: 'A basketball game on a sports channel, with a list of summer fixtures, each on its own numbered feed.' },
  { id: 'news', cat: 'live', tag: 'Networks', image: S('dz-network-news'), title: 'Local network stations, listed by city', text: 'A network affiliate list with a news programme playing, plus a line under each channel saying what is on now.' },
  { id: 'history', cat: 'live', tag: 'Documentary', image: S('dz-history-uk'), title: 'Documentary channels in 4K', text: 'A documentary group with a history channel in the preview, its programme times and Catch Up, Add to Favorite and Search buttons.' },
  { id: 'drama', cat: 'live', tag: 'Drama', image: S('dz-drama-scene'), title: 'Prime-time drama on a network feed', text: 'A drama scene on a network channel, with the surrounding group listing other stations and their current shows.' },
  { id: 'kids-bbc', cat: 'live', tag: 'Kids', image: S('dz-bbc-kids'), title: 'Children’s programmes with a schedule', text: 'A children’s channel playing a cartoon, a long list of channels beside it and the next programmes written below.' },
  { id: 'action', cat: 'vod', tag: 'Film', image: S('dz-action-film'), title: 'Pick a film, press play', text: 'An action film playing full screen in the player, with its progress bar, speed control and a Copy Stream URL button visible.' },
  { id: 'junior', cat: 'live', tag: 'Kids', image: S('dz-disney-junior'), title: 'Junior channels, one tap away', text: 'An animated adventure playing in the preview window with a kids’ channel group on the left.' },
  { id: 'lineup', cat: 'live', tag: 'Networks', image: S('dz-network-lineup'), title: 'A network’s channel groups', text: 'A large network group with its local feeds on the left and a drama playing in the middle of the screen.' },
  { id: 'family', cat: 'vod', tag: 'Family', image: S('dz-family-film'), title: 'A family special from the library', text: 'An animated holiday special playing full screen, with the family and kids categories visible in the sidebar.' },
  { id: 'pbs', cat: 'live', tag: 'Kids', image: S('dz-pbs-kids'), title: 'Pre-school channels with guide data', text: 'A pre-school channel with its current show and the next two listed, in a menu with tabs for Live TV, Movies and Series.' },
  { id: 'sky', cat: 'live', tag: 'Kids', image: S('dz-sky-kids'), title: 'Kids’ channels in 4K', text: 'A kids’ channel marked 4K in its name, playing an animated show, with an on-now and next-up schedule below.' },
];

/** Headline numbers (confirmed facts only — see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'films & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'guide included' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'help on WhatsApp' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'A crisp 4K picture', text: 'Many channels and titles stream in Ultra HD and the rest in Full HD. What reaches your eyes also depends on the source, the device and [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A programme guide that fills itself', text: 'The EPG loads into supported apps, so tonight’s schedule is one scroll away. If it ever looks empty, the [guide fix](/support/troubleshooting/#empty-guide) takes a minute.' },
  { icon: 'devices', title: 'Nothing new to buy', text: 'Install a player app on a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG portal', text: 'Three ways to sign in, so every app is covered. [Our login guide](/support/getting-started/#what-you-receive) explains which one you will receive.' },
  { icon: 'grid', title: 'Groups that make sense', text: 'Sport, news, films, kids and world TV are sorted by type and by country, which keeps the [channel line-up](/channels/) fast to browse.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'Install the app on as many devices as you like. The [screen count of your plan](/pricing/) is how many can play at once.' },
  { icon: 'chat', title: 'People answering on WhatsApp', text: 'Message the [support team](/support/) at any hour. A real person looks at your setup and replies with a fix.' },
  { icon: 'gift', title: 'A trial before you commit', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and connection before paying anything.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Try it first', text: 'A [free trial](/free-trial/) lets you watch DigitaLizard on your own screen before you decide.' },
  { icon: 'plans', title: 'Prices in plain sight', text: '[Every plan](/pricing/) shows its total, its length and its screens. No contract and no add-ons.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault blocks playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels collected from every part of the world.' },
];
