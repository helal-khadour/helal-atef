/*
  Project content — the only file you need to edit to change the work section
  or any case study page.

  Each project renders twice: as a card on the home page and as a full page at
  case-study.html?p=<slug>. Any section you leave out is simply not shown.

  ── Card fields ──────────────────────────────────────────────────────────────
  cover:   { type: 'image', src, alt } | { type: 'stat', value, label } | { type: 'statement', text }
           | { type: 'screens', alt, items: ['phone1.png', 'phone2.png', 'phone3.png'] }  → three phones
  tone:    'lilac' (black canvas) | 'mint' (light grey) | 'peach' (slate grey)
  color:   '#5B87CF'  → the pixel-art block behind an image or screens cover
  category:'gov' | 'mobile' | 'iot'

  ── Case study sections (shown in this order when present) ───────────────────
  context        'Overview' paragraph
  challenge      'The challenge' paragraph
  goals          ['…', '…']                                → numbered goal cards
  myRole         'My role' paragraph
  team           [{ name: 'Product owner', role: 'MoE' }]  → small team list
  users          [{ name: 'Applicant', body: '…' }]        → persona cards
  research       ['…']                                     → list
  insights       [{ title: '…', body: '…' }]               → insight cards
  approach       [{ title, body }]                         → numbered steps
  sections       [{ title: 'User flow', blocks: [ … ] }]   → your own sections
  outcome        { stats: [{ value, label }], text }
  learnings      ['…']                                     → 'What I learned'

  ── Blocks you can use inside sections[].blocks ─────────────────────────────
  { type: 'text', text: '…' or ['para 1', 'para 2'], lead: true }
  { type: 'image', src, alt, caption, size: 'inset' | 'wide' | 'full', ratio: '16/9', fit: 'cover' }
  { type: 'gallery', cols: 2 | 3, items: [{ src, alt, caption, ratio }] }
  { type: 'split', title, text, image: { src, alt, ratio, phone: true, tone }, reverse: true }
                                         phone: true puts a phone screen in a device frame
  { type: 'phones', tone, steps: true, items: [{ src, alt, caption }] }
                                         a row of phone screens in device frames (steps numbers them)
  { type: 'kit', name: 'metrowatch' }    live components from js/kits.js
  { type: 'compare', before: { src, alt }, after: { src, alt }, ratio: '16/10', caption }
  { type: 'video', src, poster, ratio, caption }
  { type: 'quote', text, by }
  { type: 'stats', items: [{ value, label }] }
  { type: 'cards', items: [{ title, body, icon }] }   icon = any name from js/icons.js
  { type: 'list', items: ['…'] }
  { type: 'callout', label, text }

  Image sizes to export (2× for sharp screens):
    inset  1640px wide      wide  2480px wide      full  2880px wide
    gallery of 2: 1220px    gallery of 3: 800px    phone screens: 3/4 or 9/19.5

  A block or image with no src is skipped, so nothing empty is ever shown.
*/

window.PROJECTS = [
  {
    slug: 'uap',
    title: 'Unified Admission Platform',
    short: 'UAP',
    category: 'gov',
    tone: 'lilac',
    company: 'Tetco',
    client: 'Ministry of Education, Saudi Arabia',
    year: '2025 – Present',
    role: 'Design lead, student journey',
    platform: 'Web',
    link: 'https://www.uap.sa/',
    summary:
      'The national platform where students in Saudi Arabia apply to university. I lead its design and own the full student journey.',
    tags: ['Research', 'UX Strategy', 'Government'],
    cover: { type: 'statement', text: 'One admission journey for universities across Saudi Arabia.' },

    context:
      "UAP is Saudi Arabia's single gateway to higher education. More than 400,000 students apply through it, to more than 30 public universities and other entities, including TVTC, scholarship programs and private institutions. It follows the Digital Government Authority (DGA) identity and is built with the Platforms Code components.",
    challenge:
      "Applying to university used to mean moving between disconnected systems, each with its own interface and terminology, at one of the most stressful moments in a student's life. Behind the student, every entity has its own criteria, seats, fees and exceptions, and the platform had to carry all of them without turning into thirty different products.",
    myRole:
      'I was responsible for the design from start to finish: the research and analysis, the student experience, and the back office, which covers the platform admin and the participating entities. That meant designing for every case and every requirement the entities brought, not only the main path. I work with the product owners, the entities and the development team in two-week sprints.',
    sections: [
      { title: 'How we worked', blocks: [
        { type: 'text', text: 'Agile and user-centred: every two weeks the work went around the same loop, from discovery to measuring what shipped. AI sat inside that loop, not beside it. We used it to explore ideas and content, and built our own skills on top of it.' },
        { type: 'kit', name: 'uap-method' },
      ] },
      { title: 'Research', blocks: [
        { type: 'text', text: 'Five methods, each pointed at a different voice: the people who own the platform, the universities that use it, the systems that came before it, and the students themselves.' },
        { type: 'kit', name: 'uap-research' },
      ] },
      { title: 'Who it’s for', blocks: [
        { type: 'text', text: 'Three people, one platform. The officer comes from our interviews with the universities. The student and the admin are drawn from the research and the social media analysis. No real names, no real faces.' },
        { type: 'kit', name: 'uap-personas' },
      ] },
      { title: 'Benchmark', blocks: [
        { type: 'text', text: 'Before designing anything, we compared how seven admission systems handle the same questions: how many choices, how long the window, where the data comes from, and what happens after the results.' },
        { type: 'kit', name: 'uap-benchmark' },
      ] },
      { title: 'The student journey', blocks: [
        { type: 'text', text: 'Six stages, from the first visit to a confirmed seat. For each one: what the student does, thinks and feels, what got in the way, and what we designed for it. Hover a stage to follow it down the map.' },
        { type: 'kit', name: 'uap-journey' },
      ] },
      { title: 'Back-office layouts', blocks: [
        { type: 'text', text: 'The back office is where the entities and the admin work: reviewing requests, setting up programs, managing seats. Every page shares one frame: an icon side bar, a nav bar with the side bar toggle and breadcrumbs, the content, and an action bar at the bottom. Hover a zone to read why it is there.' },
        { type: 'kit', name: 'uap-layouts' },
      ] },
      { title: 'Final student designs', blocks: [
        { type: 'text', text: 'Two screens from the start of the journey, rebuilt here in code. The welcome screen answers “where do I begin?” before asking for anything. The data check shows what the government already knows, and says what to do when it is wrong.' },
        { type: 'kit', name: 'uap-student' },
      ] },
      { title: 'After launch', blocks: [
        { type: 'text', text: 'Launch was the start of the next loop. Microsoft Clarity showed where students got stuck, and support tickets told us why. Both went into the backlog, and each fix was measured in the following weeks. Drag across the heatmap to compare the same page before and after the fixes.' },
        { type: 'kit', name: 'uap-insights' },
      ] },
    ],
    outcome: {
      stats: [
        { value: '400K+', label: 'students apply through the platform' },
        { value: '30+', label: 'public universities and other entities' },
        { value: '85%', label: 'student satisfaction after launch' },
      ],
      text: 'One journey replaced many portals for students, and one back office now carries the rules of every entity. The loop keeps running: what Clarity and the tickets show this cycle is what we design next.',
    },
  },

  {
    slug: 'tetco-design-system',
    title: 'Mada Design System',
    category: 'gov',
    tone: 'peach',
    company: 'Tetco',
    year: '2025 – 2026',
    role: 'Founded the design system',
    platform: 'Figma library and React',
    link: 'https://designsystem.tetco.sa/?path=/docs/introduction--documentation',
    linkLabel: 'Storybook',
    subtitle: 'One design system for Tetco’s government and education platforms',
    summary:
      'Tetco’s design system: it started inside one platform, grew to serve five, and was then rebuilt on the Digital Government Authority’s Platforms Code. 72 components in Figma and React, in Arabic and English, fully accessible.',
    tags: ['Design System', 'Tokens', 'Accessibility'],
    color: '#D2D6DB',
    cover: { type: 'image', src: 'assets/img/mada/cover.svg', alt: 'Pixel art: interface components assembled from tokens.', scale: 0.62 },

    context:
      'Tetco (Tatweer Educational Technologies) designs and builds digital platforms for education and government in Saudi Arabia. Each platform used to bring its own buttons, forms and tables. Mada gives all of them one foundation: tokens, components and guidelines, in Figma for designers and in React for developers, in Arabic and English.',
    myRole:
      'I founded the system with the front-end team and designed it: the foundations, the components with all their states, the accessibility checks against WCAG 2.1 AA and the DGA standards, and the documentation that goes to developers.',
    sections: [
      { title: 'The story', blocks: [
        { type: 'text', text: 'Mada was not planned as a national design system. It started small, grew with Tetco’s platforms, and changed shape when the government published its own standard.' },
        { type: 'kit', name: 'mada-story' },
      ] },
      { title: 'How a component is made', blocks: [
        { type: 'text', text: 'Every component goes through the same six steps before developers get it. Each step below shows the component itself, live: pick a step, or let it play.' },
        { type: 'kit', name: 'mada-process' },
      ] },
      { title: 'Foundations', blocks: [
        { type: 'text', text: 'The values every component is built from. Hover a color to read its token, or switch the type between Arabic and English.' },
        { type: 'kit', name: 'mada-foundations' },
      ] },
      { title: 'Components', blocks: [
        { type: 'text', text: '72 components in seven groups, from buttons and inputs to tables, dialogs and page templates. Every one has its Figma variants, its states and its Storybook page.' },
        { type: 'kit', name: 'mada-components' },
      ] },
    ],
    outcome: {
      stats: [
        { value: '72', label: 'components in 7 groups, in Figma and React' },
        { value: '5', label: 'government platforms use it' },
        { value: 'v1.8', label: 'released, from v0.1 in March 2025 to v1.8 in December 2026' },
      ],
      text: 'Designers start from the Figma library and developers install the same components from the package, so a screen designed in Figma is built with the parts it was drawn with. Because the library now follows the Platforms Code, new platforms start with forms, tables and navigation already done, already accessible and already in two languages.',
    },
  },
  {
    slug: 'mealtime',
    title: 'Mealtime',
    category: 'mobile',
    tone: 'mint',
    color: '#2C5947',
    company: 'Mealtime (BakerSoft)',
    client: 'Germany',
    year: '2022 – 2023',
    role: 'Product Designer',
    platform: 'iOS, Android, web, kiosk',
    link: 'https://apps.apple.com/de/app/mealtime/id6476487471',
    linkLabel: 'App Store',
    subtitle: 'Fresh meals at work, picked up from a machine',
    summary:
      'Order fresh meals at work, pay with your company subsidy, and collect them from a Mealtime machine by scanning a QR code. I built the design system behind it and designed the app end to end.',
    tags: ['Mobile', 'Design System', 'Kiosk'],
    cover: {
      type: 'screens',
      alt: 'Three Mealtime screens: a meal detail page, the home screen with an order ready for pickup, and the QR scanner pointed at a Mealtime machine',
      items: ['assets/img/mealtime/product-en.png', 'assets/img/mealtime/home.png', 'assets/img/mealtime/scan.png'],
    },

    context:
      'Mealtime brings fresh food to the workplace around the clock. People pick meals from a menu that changes all the time, pay in the app, often with a meal subsidy from their employer, then scan a QR code on the Mealtime machine in their office and the food comes out. The same company runs bakery ordering too, with a dashboard for bakery staff and self-service kiosks in store.',
    challenge:
      'A lunch order has to fit into a short break. People need to see what is available today, what it really costs after the subsidy, and how long they have to collect it, without thinking about any of it. And the phone, the machine, the kiosk and the dashboard had to feel like one product.',
    goals: [
      'Order a meal in a few taps',
      'Make the subsidy and the real price obvious',
      'Never miss a pickup',
    ],
    myRole:
      'I was the product designer for Mealtime and BakerSoft. I built and documented one design system across the Mealtime app, the BakerSoft dashboard and the kiosks, and designed the app and the dashboard end to end, from customer research to high-fidelity UI.',
    team: [
      { name: 'Product team', role: 'Mealtime' },
      { name: 'Product designer', role: 'Me' },
      { name: 'Developers', role: 'App, web and kiosk' },
    ],
    approach: [
      { title: 'Walk through the ordering', body: 'Took the ordering experience apart step by step, from opening the app to taking the food out of the machine.' },
      { title: 'Build the components first', body: 'Built the shared components before the screens: product cards, price with subsidy, order cards, tabs and the tab bar. Screens were assembled from them.' },
      { title: 'Design around the pickup', body: 'Shaped the flow around the machine: the app shows when the order is ready and how long is left, and the scan button is always one tap away.' },
      { title: 'Carry it to every surface', body: 'Used the same language for the bakery kiosk and the staff dashboard, sized for people standing in line and for staff at a desk.' },
    ],
    sections: [
      { title: 'From menu to machine', blocks: [
        { type: 'text', text: 'The whole order in four screens: find a meal, add it, see when it is ready, then scan the code on the machine to collect it.' },
        { type: 'phones', tone: 'mint', steps: true, items: [
          { src: 'assets/img/mealtime/home.png', alt: 'Home screen with the subsidy, an order ready for pickup and loyalty points', caption: 'Home' },
          { src: 'assets/img/mealtime/product-en.png', alt: 'Meal detail with weight, price, quantity, dietary tags and add to cart', caption: 'Add' },
          { src: 'assets/img/mealtime/orders.jpg', alt: 'Orders screen with orders ready for pickup and the time left for each', caption: 'Wait' },
          { src: 'assets/img/mealtime/scan.png', alt: 'QR scanner pointed at the screen of a Mealtime machine', caption: 'Collect' },
        ] },
      ] },
      { title: 'Prices people can trust', blocks: [
        { type: 'split', title: 'The subsidy, out in the open', text: 'Many companies pay part of the meal. The subsidy screen shows the budget left this week, and for each category what you pay yourself and how many products a day the subsidy covers.', image: { src: 'assets/img/mealtime/subsidy.jpg', alt: 'Subsidy screen with the available weekly budget and the own share for breakfast, main dishes, snacks and drinks', phone: true } },
        { type: 'split', reverse: true, title: 'One price, both numbers', text: 'Every product shows the full price crossed out next to the price after the subsidy, so the saving is visible at the moment of choosing.', image: { src: 'assets/img/mealtime/product.jpg', alt: 'Meal detail with the subsidized price next to the crossed-out full price', phone: true, tone: 'peach' } },
        { type: 'split', title: 'Coupons', text: 'Offers live in their own tab, as large cards that say the deal in a few words.', image: { src: 'assets/img/mealtime/coupons.jpg', alt: 'Coupons screen with three offer cards', phone: true } },
      ] },
      { title: 'Beyond the phone', blocks: [
        { type: 'text', text: 'The same team and the same components also ran the bakery side: the staff dashboard below, and the self-service kiosk and pickup terminal for Lila Bäcker, which has its own case study.' },
        { type: 'image', size: 'wide', ratio: '2000/898', src: 'assets/img/mealtime-dashboard.png', alt: 'Bakery dashboard on laptop and tablet showing customer and order statistics', caption: 'The dashboard bakery staff use to follow customers, orders and stores.' },
      ] },
    ],
    outcome: {
      text: 'Mealtime shipped on the App Store in Germany, with the same components behind the app, the kiosk and the dashboard.',
    },
  },

  {
    slug: 'lila',
    title: 'Lila',
    category: 'iot',
    tone: 'mint',
    color: '#C99BCB',
    company: 'BakerSoft',
    client: 'Lila Bäcker, Germany',
    year: '2022 – 2023',
    role: 'Product Designer',
    platform: 'Self-service kiosk and pickup terminal',
    subtitle: 'Order at the kiosk, collect from the machine',
    summary:
      'A self-service kiosk and a pickup terminal for a bakery chain: order bread and coffee on the screen, or collect an app order from the machine. I designed the flows, the components and every state the machine can be in, in the same team as Mealtime.',
    tags: ['Kiosk', 'Service Design', 'Design System'],
    cover: {
      type: 'image',
      src: 'assets/img/mealtime-kiosk.png',
      alt: 'Lila self-service kiosk with categories, offers, popular products and a card reader below the screen',
      fit: 'contain',
    },

    context:
      'Lila Bäcker sells bread, pastries and coffee across its stores. BakerSoft, the company behind Mealtime, built two machines for them: a kiosk where people order and pay on a touch screen, and a pickup terminal where people collect what they ordered in the app, coffee included, without waiting at the counter.',
    challenge:
      'People use a kiosk standing up, often in a queue, often for the first time. A machine can also be busy, out of a product or fail in the middle of a handout. Every one of those moments needed a clear screen that tells people what is happening and what to do next.',
    goals: [
      'Order or collect in a few taps',
      'Never leave someone in front of a machine without knowing what to do',
      'One look across the app, the kiosk and the terminal',
    ],
    myRole:
      'I was a product designer in the BakerSoft product team, the same team as Mealtime. I designed the flows and the screens for the kiosk and the pickup terminal, and built the components they share with the app.',
    team: [
      { name: 'Product team', role: 'BakerSoft' },
      { name: 'Product designer', role: 'Me' },
      { name: 'Developers', role: 'Kiosk, terminal and app' },
    ],
    approach: [
      { title: 'Map every state of the machine', body: 'Drew each flow as a map with every decision the machine makes: a QR code that does not scan, a pickup time that has passed, a busy machine, a failed handout.' },
      { title: 'One card per moment', body: 'Gave every state the same shape: an icon, one short sentence, one clear action. People learn it once and can read any screen at a glance.' },
      { title: 'Design for standing people', body: 'Large touch targets, a keypad for the order number, the total and the order button always at the bottom of the screen.' },
      { title: 'Reuse the Mealtime components', body: 'Product cards, prices, coupons and tabs came from the shared library, set in the Lila colors.' },
    ],
    sections: [
      { title: 'Pick up an order', blocks: [
        { type: 'text', text: 'Collecting an app order takes five screens. Scan the QR code or type the order number, and the machine hands the order out, then asks you to take the cup before it says the handout worked.' },
        { type: 'phones', device: 'kiosk', tone: 'lila', steps: true, items: [
          { src: 'assets/img/lila/pickup-1-scan.webp', alt: 'Start screen asking to scan the order QR code at the terminal, or enter the order number', caption: 'Scan or type' },
          { src: 'assets/img/lila/pickup-2-number.webp', alt: 'Order number entered and checked, with a confirm button', caption: 'Confirm' },
          { src: 'assets/img/lila/pickup-3-handout.webp', alt: 'Handout in progress screen', caption: 'Handout' },
          { src: 'assets/img/lila/pickup-4-cup.webp', alt: 'Screen asking to remove the cup from the machine', caption: 'Take the cup' },
          { src: 'assets/img/lila/pickup-5-done.webp', alt: 'Handout was successful screen with a check mark', caption: 'Done' },
        ] },
      ] },
      { title: 'Order at the terminal', blocks: [
        { type: 'text', text: 'People without the app order on the screen itself: browse the start page, add coupons, place the order, then choose how to get the receipt.' },
        { type: 'phones', device: 'kiosk', tone: 'lila', steps: true, items: [
          { src: 'assets/img/lila/order-1-start.webp', alt: 'Start page with categories, an offer banner, happy hour bags and popular products', caption: 'Start page' },
          { src: 'assets/img/lila/order-2-coupons.webp', alt: 'Available coupons dialog with two offers to redeem', caption: 'Coupons' },
          { src: 'assets/img/lila/order-3-placed.webp', alt: 'Order placed confirmation', caption: 'Order placed' },
          { src: 'assets/img/lila/order-4-receipt.webp', alt: 'Receipt screen with a QR code to download it, or print it', caption: 'Receipt' },
          { src: 'assets/img/lila/order-5-thanks.webp', alt: 'Thank you for your order screen', caption: 'Thank you' },
        ] },
      ] },
      { title: 'When something goes wrong', blocks: [
        { type: 'text', text: 'Most of the design work was in the moments nobody plans for. Each one keeps the same shape: what happened, and the one thing to do now.' },
        { type: 'phones', device: 'kiosk', tone: 'lila', items: [
          { src: 'assets/img/lila/err-rescan.webp', alt: 'Something went wrong message over the scan screen, asking to rescan the QR code', caption: 'Scan failed' },
          { src: 'assets/img/lila/err-number.webp', alt: 'Order number field with an error under it', caption: 'Wrong number' },
          { src: 'assets/img/lila/err-expired.webp', alt: 'Pick-up time expired, with products that are still available', caption: 'Time expired' },
          { src: 'assets/img/lila/err-timeout.webp', alt: 'Session timeout with a 15 second countdown and a continue button', caption: 'Session timeout' },
        ] },
      ] },
      { title: 'At the machine', blocks: [
        { type: 'split', reverse: true, title: 'Less waste at the machine', text: 'The terminal asks for a reusable cup first and only gives out a cup after ten seconds. The receipt is a QR code to download on the phone, with printing as the second choice.', image: { src: 'assets/img/lila/cup.webp', alt: 'Screen asking to use a reusable cup, or the machine provides a cup after ten seconds', phone: true, device: 'kiosk', tone: 'lila', ratio: '5/6' } },
        { type: 'split', title: 'Everything within reach', text: 'Categories on the left, offers and popular products in the middle, and the total with the order button fixed at the bottom. Customers scan their customer card to collect points, then pay on the card reader below the screen.', image: { src: 'assets/img/mealtime-kiosk.png', alt: 'Self-service bakery kiosk with categories, offers and popular products', ratio: '4/5' } },
      ] },
      { title: 'Flows designed', blocks: [
        { type: 'cards', items: [
          { title: 'Pick up an order', body: 'Scan the order QR code or type the number, then collect the order from the machine.', icon: 'phone' },
          { title: 'Order at the terminal', body: 'Browse, add products and pay by card, without the app.', icon: 'grid' },
          { title: 'Customer card and points', body: 'Scan the customer card to collect points and see them on the start page.', icon: 'star' },
          { title: 'Coupons and happy hour', body: 'Offers and end-of-day deals on the start page and in their own sections.', icon: 'tag' },
          { title: 'Unavailable products', body: 'What to show when a product is sold out, and what to offer instead.', icon: 'eye' },
          { title: 'Handout and refunds', body: 'A busy machine, the next free slot, a failed handout and getting the money back.', icon: 'flow' },
        ] },
      ] },
    ],
  },

  {
    slug: 'metro-watch',
    title: 'Metro Watch',
    subtitle: 'One app to control every kind of smart lock',
    category: 'iot',
    tone: 'lilac',
    color: '#0C0C0D',
    company: 'Disrupt-X',
    year: '2021 – 2022',
    role: 'Lead UI/UX Designer',
    platform: 'iOS app, one of seven IoT apps',
    link: 'https://apps.apple.com/ae/app/metro-watch/id1580122520',
    linkLabel: 'App Store',
    summary:
      'An IoT app for smart padlocks and smart parking locks. Every lock type is controlled differently, and I led the design of one screen system that adapts to all of them, shared across seven Disrupt-X apps.',
    tags: ['IoT', 'Mobile', 'Design System'],
    cover: {
      type: 'screens',
      alt: 'Three Metro Watch screens: the lock detail, the home screen with pinned locks, and the unlock screen',
      items: ['assets/img/metro-watch/padlock.png', 'assets/img/metro-watch/home.png', 'assets/img/metro-watch/unlock.png'],
    },

    context:
      'Metro Watch secures assets with smart padlocks and smart parking locks. From one app, a business unlocks its locks, gives people access, sees who opened what and when, and tracks where each lock is. It is one of seven IoT apps Disrupt-X built on the same platform.',
    challenge:
      'Every lock type works in its own way. A Bluetooth padlock only opens when you are standing next to it, a 4G lock can be opened from anywhere, an NFC lock needs a tap, and a parking lock guards a bay instead of a door. The app had to control all of them without asking people to learn a new screen for every device, and it had to look and behave like its six sibling apps.',
    goals: [
      'One screen pattern that works for every lock type',
      'Make giving and removing access quick and safe',
      'The same look, feel and behavior across all seven apps',
    ],
    myRole:
      'I led the design team. I owned the look and feel of the whole app, and I made sure all seven IoT apps followed the same patterns and standards, so a person who knows one of them already knows the others.',
    team: [
      { name: 'Design team', role: 'Team lead' },
      { name: 'Stakeholders', role: 'Disrupt-X' },
      { name: 'Seven apps', role: 'One shared standard' },
    ],
    approach: [
      { title: 'Stakeholder sessions', body: 'Started with the stakeholders: collected their ideas, their notes and what each lock had to do in the field.' },
      { title: 'Map every lock type', body: 'Listed every lock type and how each one is controlled: Bluetooth, remote over the network, NFC, and parking locks.' },
      { title: 'Wireframes', body: 'Worked out the structure in wireframes: home, lock detail, unlock, access, groups and location.' },
      { title: 'One adaptive design', body: 'Designed one set of screens that adapts to the lock in front of it, instead of a separate flow for each device.' },
      { title: 'A standard for seven apps', body: 'Turned the patterns into a shared standard so all seven IoT apps work the same way.' },
    ],
    sections: [
      { title: 'One screen, every lock', blocks: [
        { type: 'text', text: 'The unlock screen is the same for every lock. It lists the ways to unlock (Bluetooth, remotely or NFC) and turns on only the ones the lock supports. People learn one screen, and the app handles the differences.' },
        { type: 'kit', name: 'metrowatch-unlock' },
        { type: 'phones', tone: 'lilac', items: [
          { src: 'assets/img/metro-watch/unlock.png', alt: 'Unlock screen with the three ways to unlock and a slide to unlock control', caption: 'Unlock' },
          { src: 'assets/img/metro-watch/padlock.png', alt: 'Lock detail screen with status, users, token expiry and next charge', caption: 'Lock detail' },
          { src: 'assets/img/metro-watch/padlock-details.png', alt: 'Lock detail screen scrolled down to last unlocked, alarms and hardware details', caption: 'Device details' },
        ] },
      ] },
      { title: 'Everything in one place', blocks: [
        { type: 'split', title: 'Home', text: 'Locks are counted by family, padlocks and parking locks. The ones you use most are pinned with a one-tap unlock, and the latest alarms sit right below them.', image: { src: 'assets/img/metro-watch/home.png', alt: 'Home screen with lock counts, pinned locks and last alarms', phone: true } },
        { type: 'split', reverse: true, title: 'Location and geofence', text: 'Each lock shows where it is on the map. Tracking, a geofence and minimum and maximum speeds are set from the same card, and leaving the geofence raises an alarm.', image: { src: 'assets/img/metro-watch/location.png', alt: 'Device location screen with the lock on a map and tracking and geofence switches', phone: true, tone: 'peach' } },
        { type: 'split', title: 'Scheduled access', text: 'Access can be full-time, scheduled, one-time or temporary. A schedule takes a time zone, a date range and a repeat pattern: daily, weekly or custom.', image: { src: 'assets/img/metro-watch/schedule.png', alt: 'Create scheduled access screen with time zone, dates and repeat options', phone: true } },
      ] },
      { title: 'Groups in four steps', blocks: [
        { type: 'text', text: 'Groups manage people and locks together. Creating one takes four short steps: the details, the locks, the users, then which alarms the group receives and where they are sent.' },
        { type: 'phones', tone: 'mint', steps: true, items: [
          { src: 'assets/img/metro-watch/group-1-details.png', alt: 'Step 1: group name, description and type', caption: 'Details' },
          { src: 'assets/img/metro-watch/group-2-locks.png', alt: 'Step 2: select locks', caption: 'Locks' },
          { src: 'assets/img/metro-watch/group-3-users.png', alt: 'Step 3: select users', caption: 'Users' },
          { src: 'assets/img/metro-watch/group-4-alarms.png', alt: 'Step 4: operational and status alarms', caption: 'Alarms' },
        ] },
      ] },
    ],
    outcome: {
      stats: [
        { value: '7', label: 'IoT apps on one shared standard' },
        { value: '3', label: 'ways to unlock: Bluetooth, remote and NFC' },
        { value: '4', label: 'access types: full-time, scheduled, one-time, temporary' },
      ],
      text: 'Metro Watch shipped on the App Store. It shares one look, one set of components and one way of working with the other six Disrupt-X apps, so a person who knows one app already knows the rest.',
    },
  },
];

window.CATEGORIES = [
  { id: 'all', label: 'All work' },
  { id: 'gov', label: 'Government & EdTech' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'iot', label: 'IoT & Dashboards' },
];
