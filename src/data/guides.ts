export interface Guide {
  slug: string;
  category: 'Routes' | 'Local Foods' | 'Popular Places';
  title: string;
  description: string;
  readTime: string;
  updatedAt: string;
  quickAnswer: string;
  facts: { label: string; value: string }[];
  sections: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
}

export const guides: Guide[] = [
  {
    slug: 'jammu-to-kashmir-road-trip',
    category: 'Routes',
    title: 'Kashmir Road Trip: Best Routes, Local Stops & Custom Family Tips',
    description: 'A complete, local enthusiast’s guide to travelling to Srinagar, Gulmarg, Pahalgam & Sonamarg from Jammu, Katra, Amritsar, or Pathankot.',
    readTime: '8 min read',
    updatedAt: '2026-12-05',
    quickAnswer: 'Whether you start from Jammu, Katra (after Vaishno Devi darshan), Pathankot, or Amritsar, the road to Srinagar via NH44 takes around 6 to 7 hours from Jammu. Our owner personally helps you shape the route, pace, and stops around your family’s comfort and schedule.',
    facts: [
      { label: 'Starting Points', value: 'Jammu, Katra, Pathankot, Amritsar, or Srinagar' },
      { label: 'Travel Time', value: '6 – 7 hrs (Jammu to Srinagar)' },
      { label: 'Best Season', value: 'March – October (Lush/Pleasant), Dec – Feb (Snow)' },
      { label: 'Ideal Group', value: 'Couples, Families (4–8) & Groups (10+)' },
    ],
    sections: [
      {
        heading: '1. Start Where Your Journey Actually Begins',
        body: `One of the biggest misconceptions about visiting Kashmir by road is that you have to start in Jammu city. In reality, our guests join us from wherever their train, flight, or pilgrimage ends. Many families finish their Mata Vaishno Devi darshan in Katra, rest for a night, and start fresh toward Srinagar the very next morning. Others land at Amritsar Airport or Pathankot Junction and want a smooth, direct mountain transfer without switching taxis three times.

Because we operate across Jammu, Katra, Pathankot, Amritsar, and Srinagar, your itinerary starts at your doorstep. You don't have to figure out connecting buses or negotiate with strangers at railway stations. Tell us where you arrive, how many people are in your group, and what time you want to move — we handle the rest.`,
      },
      {
        heading: '2. The Magic of NH44: Local Stops That Make the Drive',
        body: `As locals who have driven this highway hundreds of times, we always tell our guests: the drive to Kashmir is half the holiday. Leaving early in the morning lets you beat city traffic and catch the first cool breeze as the road climbs toward Udhampur and Chenani.

Your first memorable halt should be Kud. Famous across North India for its fresh, warm Patisa (a flaky, melt-in-the-mouth sweet made with pure ghee), Kud is also where the pine trees start thickening. Just ahead lies Patnitop — if you have an extra hour or two, a quick detour to Patnitop or Sanasar's meadows sets the mood for the mountains.

Further along, near Ramban and Peerah, you'll find iconic roadside dhabas serving steaming Rajma Chawal with desi ghee and spicy anardana chutney. Don't skip this! After crossing the modern Banihal–Qazigund tunnel, the landscape transforms almost instantly: flat, lush green fields, willow trees, and distant snow-dusted peaks welcome you into the Kashmir Valley.`,
      },
      {
        heading: '3. Day-by-Day Flow: Srinagar, Gulmarg, Pahalgam & Sonamarg',
        body: `A classic 5-to-6-day Kashmir road trip gives everyone — from grandparents to kids — enough breathing room to actually enjoy each place rather than just ticking off photos.

• Days 1 & 2 (Srinagar): Settle into a houseboat or lakeside hotel on Dal Lake. Take a late-afternoon Shikara ride when the water turns golden, visit the Mughal Gardens (Nishat and Shalimar), and explore the old city's spice and dry-fruit markets.
• Day 3 (Gulmarg): Drive up to Gulmarg for the Gondola cable car. In winter, it's a snow wonderland; in summer, it's endless green meadows.
• Day 4 (Pahalgam): The drive to Pahalgam along the Lidder River is pure poetry. Stop at Pampore's saffron fields and Awantipora ruins on the way. Spend time walking by the river or visiting Betaab Valley and Aru Valley.
• Day 5 (Sonamarg or Offbeat Doodhpathri): Depending on the season, head to Sonamarg's glaciers or take a quieter day trip to Doodhpathri's rolling pastures.`,
      },
      {
        heading: '4. Custom Itineraries Guided by Experience',
        body: `No two groups travel the same way. A honeymoon couple wants quiet sunset spots and boutique stays; a family of 10 with elders needs shorter driving legs, clean restroom stops, and zero rush; a group of friends wants adventure and late-night bonfires.

That's why we don't force you into a rigid, cookie-cutter package. When you message us on WhatsApp, our owner personally listens to your constraints — your exact number of days, group size, and budget — and helps you build a realistic, stress-free Kashmir plan.`,
      },
    ],
    faqs: [
      {
        q: 'Can we start our Kashmir trip from Katra or Amritsar instead of Jammu?',
        a: 'Yes! We regularly pick up families and groups from Katra, Pathankot, Amritsar, and Srinagar itself, building a custom itinerary from your exact starting point.',
      },
      {
        q: 'Can we cover Gulmarg, Pahalgam, and Sonamarg in one trip?',
        a: 'Absolutely. Most groups plan a 4 to 6 day custom itinerary, and our owner can help you balance travel time and sightseeing.',
      },
    ],
  },
  {
    slug: 'jammu-to-leh-ladakh-guide',
    category: 'Routes',
    title: 'Leh–Ladakh by Road: Routes from Jammu, Srinagar or Manali',
    description: 'An insider’s guide to planning a Leh–Ladakh road expedition from Jammu, Srinagar, Katra, or Manali — altitude, passes, and custom group pacing.',
    readTime: '9 min read',
    updatedAt: '2026-12-05',
    quickAnswer: 'You can enter Ladakh either via the Jammu–Srinagar–Kargil–Leh highway (gradual altitude gain, ideal for families) or the Manali–Kullu–Atal Tunnel–Leh route. With local guidance from our owner, your group gets a custom itinerary paced for safe acclimatization and unforgettable mountain views.',
    facts: [
      { label: 'Starting Points', value: 'Jammu, Katra, Srinagar, Manali, Kullu, or Leh' },
      { label: 'Recommended Pace', value: '2 – 3 days to reach Leh comfortably' },
      { label: 'Best Season', value: 'May – September' },
      { label: 'Ideal Group', value: 'Friends (6–15) & Adventure Families' },
    ],
    sections: [
      {
        heading: '1. Srinagar Route vs. Manali Route: A Local’s Honest Take',
        body: `Choosing how to enter Ladakh is the single most important decision for your trip. If you are travelling with family, kids, or anyone visiting high altitude for the first time, we strongly recommend starting from Jammu, Katra, or Srinagar and taking the Sonamarg–Zoji La–Kargil–Leh highway. Why? Because the altitude rises gradually. Sleeping in Srinagar (~5,200 ft) and then Kargil (~8,780 ft) gives your body time to adjust naturally before reaching Leh (~11,500 ft).

On the other hand, if you're a group of friends looking for raw, dramatic high-altitude passes right from day one, starting from Manali or Kullu via the Atal Tunnel, Jispa, Baralacha La, and Tanglang La is pure adrenaline. Many of our groups do a full circuit: enter via Srinagar, exit via Manali (or vice versa), so they never repeat the same road twice.`,
      },
      {
        heading: '2. Life Above 11,000 Feet: What to Expect',
        body: `Ladakh rewards travellers who slow down. On your first day in Leh, take it easy — drink plenty of water, enjoy a bowl of hot Thukpa, and stroll through the local market in the evening.

Once acclimatized, the classic circuit opens up:
• Sham Valley & Sangam: Visit Magnetic Hill, Gurudwara Pathar Sahib, and the confluence of the Indus and Zanskar rivers.
• Nubra Valley via Khardung La: Cross one of the world's highest motorable passes to reach Hunder's silver sand dunes and Diskit Monastery.
• Pangong Tso: Drive via Shyok or Chang La to witness the famous colour-changing lake. Watching sunrise over Pangong with a cup of hot tea is a memory that stays with you for life.`,
      },
      {
        heading: '3. Safety, Packing & Weather Tips',
        body: `Mountain weather in Ladakh changes in minutes. Even in July, evenings at Pangong and Nubra can drop near freezing. Pack layers: a good windproof jacket, thermals, sunglasses (UV protection is a must at high altitude), sunscreen, and lip balm.

Having a seasoned local driver who knows where oxygen cylinders, medical posts, and reliable homestays are located makes all the difference. Our owner personally briefs every group before departure so you know exactly what to expect.`,
      },
    ],
    faqs: [
      {
        q: 'Can we start in Manali or Leh and finish in Srinagar or Jammu?',
        a: 'Yes! One-way and circuit itineraries between Manali, Leh, Srinagar, and Jammu are very popular and we customize them around your flights or trains.',
      },
      {
        q: 'What is the best time to travel to Leh–Ladakh by road?',
        a: 'May to September is ideal when Zoji La, Baralacha La, and Chang La are open.',
      },
    ],
  },
  {
    slug: 'jammu-to-delhi-chandigarh-amritsar-daily-routes',
    category: 'Routes',
    title: 'Intercity Travel: Jammu, Katra & Pathankot to Delhi, Chandigarh & Amritsar',
    description: 'Smooth daily intercity travel connecting Jammu, Katra, Pathankot, Amritsar, Chandigarh & Delhi — timings, food halts, and instant WhatsApp booking.',
    readTime: '6 min read',
    updatedAt: '2026-12-05',
    quickAnswer: 'Our daily express service connects Jammu, Katra, and Pathankot with Amritsar (3.5–4 hrs), Chandigarh (6–7 hrs), and Delhi (10–11 hrs). Whether it’s an airport drop, a medical visit, or a weekend Golden Temple trip, you can book for 1 person or a full group directly on WhatsApp.',
    facts: [
      { label: 'Jammu ↔ Amritsar', value: '~215 km (3.5 – 4 hrs)' },
      { label: 'Jammu ↔ Chandigarh', value: '~340 km (6 – 7 hrs)' },
      { label: 'Jammu ↔ Delhi', value: '~590 km (10 – 11 hrs)' },
      { label: 'Pickups', value: 'Jammu, Katra, Pathankot & En-route' },
    ],
    sections: [
      {
        heading: '1. Stress-Free Highway Travel Across North India',
        body: `Whether you're catching an international flight out of Delhi, visiting PGI or Mohali in Chandigarh, or planning a soulful weekend at the Golden Temple in Amritsar, reliable road transport saves you from last-minute train waitlists and expensive surge-priced flights.

We run daily departures from Jammu with flexible pickups in Katra and Pathankot. You can book a single seat if you're travelling solo, or reserve a dedicated trip for your entire family.`,
      },
      {
        heading: '2. Clean Halts & Highway Comfort',
        body: `Long highway drives are only as good as the stops you make. Our drivers know the cleanest, family-friendly dhabas along NH44 — from Haveli in Jalandhar to classic Murthal paranthas near Delhi. Need an extra stop for kids or elders? Just ask.`,
      },
    ],
    faqs: [
      {
        q: 'Can I get picked up from Katra or Pathankot for Delhi or Chandigarh?',
        a: 'Yes, we offer flexible pickups from Jammu, Katra, Pathankot, and en-route towns.',
      },
    ],
  },
  {
    slug: 'jammu-to-himachal-scenic-routes',
    category: 'Routes',
    title: 'Himachal Pradesh: Custom Routes to Shimla, Manali, Kullu, Dharamshala & Dalhousie',
    description: 'Explore Himachal from Jammu, Pathankot, Chandigarh, or Delhi — scenic pine valleys, café towns, and custom family or group itineraries.',
    readTime: '7 min read',
    updatedAt: '2026-12-05',
    quickAnswer: 'Himachal Pradesh is a paradise of pine forests, river valleys, and cozy hill towns. Whether you start from Jammu, Pathankot, Chandigarh, Shimla, Manali, or Kullu, we craft custom itineraries for 2 to 30+ people — from quick 3-day Dalhousie breaks to full 7-day Himachal circuits.',
    facts: [
      { label: 'Starting Points', value: 'Jammu, Pathankot, Chandigarh, Shimla, Manali, Kullu' },
      { label: 'Quick Escapes', value: 'Dalhousie (4.5 hrs) & Dharamshala (5 hrs)' },
      { label: 'Full Circuits', value: 'Shimla – Kullu – Manali – Atal Tunnel' },
      { label: 'Best Season', value: 'March – June & Oct – Feb' },
    ],
    sections: [
      {
        heading: '1. Choose Your Himachal Mood',
        body: `Himachal isn't one single vibe — every valley has its own personality:
• Dalhousie & Khajjiar: Just 4.5 hours from Jammu via Pathankot, Dalhousie offers quiet colonial-era walks, dense deodar forests, and the famous green meadow of Khajjiar. Ideal for relaxed family weekends.
• Dharamshala & McLeod Ganj: About 5 hours from Jammu, this is where Tibetan culture meets Dhauladhar mountain views. Great for café hopping, Bhagsu Waterfall, and peaceful monastery visits.
• Kullu, Manali & Atal Tunnel: The classic adventure hub! From river rafting in Kullu to snow points at Solang Valley and Sissu across the Atal Tunnel, it's a favourite for friend groups and young families.
• Shimla & Kufri: Timeless Ridge walks, toy-train charm, and cedar-lined roads.`,
      },
      {
        heading: '2. Why Custom Planning Beats Generic Packages',
        body: `Peak-season traffic in Manali or Shimla can eat up half your day if you don't time your drives right. Because our owner and drivers know the local rhythms, we help you schedule early departures, pick quieter viewpoints, and match your route to your exact starting city — whether that's Jammu, Chandigarh, Shimla, or Manali.`,
      },
    ],
    faqs: [
      {
        q: 'Can we start our Himachal tour from Chandigarh or Shimla instead of Jammu?',
        a: 'Yes! We arrange pickups from Jammu, Pathankot, Chandigarh, Shimla, Kullu, and Manali based on your travel plan.',
      },
    ],
  },
  {
    slug: 'local-foods-jammu-kashmir-leh-highway',
    category: 'Local Foods',
    title: 'Must-Try Local Foods on the Jammu–Kashmir–Leh–Himachal Highways',
    description: 'A local foodie’s trail: Kaladi Kulcha in Jammu, Rajma Chawal in Peerah, Kud Patisa, Kashmiri Wazwan, Ladakhi Thukpa & Himachali Siddu.',
    readTime: '7 min read',
    updatedAt: '2026-12-05',
    quickAnswer: 'Half the joy of a mountain road trip is the food! Start with sizzling Kaladi Kulcha in Jammu and Peerah’s famous Rajma Chawal, grab warm Patisa in Kud, savour Kashmiri Kahwa and Wazwan in Srinagar, warm up with Thukpa in Leh, or try steamed Siddu in Manali.',
    facts: [
      { label: 'Jammu & Kud', value: 'Kaladi Kulcha, Peerah Rajma Chawal, Kud Patisa' },
      { label: 'Kashmir Valley', value: 'Wazwan, Rogan Josh, Noon Chai, Saffron Kahwa' },
      { label: 'Leh–Ladakh', value: 'Thukpa, Momos, Butter Tea, Apricot Jam' },
      { label: 'Himachal & Amritsar', value: 'Himachali Siddu, Trout Fish, Amritsari Kulcha' },
    ],
    sections: [
      {
        heading: '1. Jammu’s Unbeatable Street & Highway Classics',
        body: `Before you even leave Jammu, grab a hot Kaladi Kulcha — local Dogra cheese pan-fried until crispy outside and gooey inside, tucked into a toasted kulcha with tangy chutney. It's pure comfort.

Once you hit NH44 toward Kashmir or Patnitop, two stops are non-negotiable for locals:
• Kud Patisa: Made fresh in small batches with pure desi ghee, Kud's Patisa is light, flaky, and melts on your tongue.
• Peerah Rajma Chawal: Small red kidney beans slow-cooked in mountain water, served over steaming basmati rice with a generous spoon of desi ghee and anardana chutney.`,
      },
      {
        heading: '2. Kashmir Valley: Warmth in Every Cup & Plate',
        body: `As soon as you enter Kashmir, the flavours shift to aromatic saffron, cardamom, and slow-cooked spices. Start your mornings with Noon Chai (pink salted tea) and crusty local bakery bread like Lavasa or Czochwor. In the evenings, a cup of golden Kahwa topped with crushed almonds by Dal Lake is unforgettable. For dinner, try authentic Wazwan dishes like Gushtaba, Rista, or Rogan Josh.`,
      },
      {
        heading: '3. Ladakh & Himachal: Mountain Comfort Food',
        body: `High up in Leh, your body craves warm, nourishing food. A steaming bowl of Thukpa (hand-pulled noodle soup with veggies or meat) and freshly steamed momos with fiery chilli-garlic sauce are staples. Don't leave without trying local apricot jam and sea-buckthorn juice.

Over in Himachal (Kullu–Manali–Shimla), look out for Siddu — a traditional steamed wheat bun stuffed with spiced walnuts or poppy seeds, served with melted ghee and green chutney.`,
      },
    ],
    faqs: [
      {
        q: 'Will our driver know the best clean, local food stops?',
        a: 'Yes! Our drivers are locals who know the cleanest, most authentic dhabas and family-friendly food joints on every route.',
      },
    ],
  },
  {
    slug: 'top-places-kashmir-leh-himachal-groups',
    category: 'Popular Places',
    title: 'Top Places in Jammu, Kashmir, Leh & Himachal for Families and Groups',
    description: 'Local recommendations on where to go in Jammu, Kashmir, Ladakh, and Himachal based on your group size, age mix, and travel style.',
    readTime: '7 min read',
    updatedAt: '2026-12-05',
    quickAnswer: 'For multi-generation families, Patnitop, Sanasar, Pahalgam, Srinagar, and Dalhousie offer gentle walks and cozy stays. For friend groups chasing adventure, Pangong Lake, Nubra Valley, Manali, and Atal Tunnel deliver unforgettable high-altitude thrills — all customizable from Jammu, Katra, Amritsar, or Chandigarh.',
    facts: [
      { label: 'Jammu Region Gems', value: 'Patnitop, Sanasar, Nathatop, Bhaderwah, Katra' },
      { label: 'Best for Families', value: 'Pahalgam, Srinagar, Dalhousie, Shimla' },
      { label: 'Best for Friend Groups', value: 'Leh, Pangong, Nubra, Manali, Kasol' },
      { label: 'Custom Planning', value: '1-on-1 guidance from our owner' },
    ],
    sections: [
      {
        heading: '1. Hidden & Classic Gems Right Around Jammu',
        body: `You don't always need a 7-day leave to experience the mountains. Just 3 hours from Jammu lies Patnitop, Sanasar, and Nathatop — lush pine meadows where families can picnic, kids can enjoy pony rides, and adventure lovers can try paragliding in Sanasar. If you want something truly offbeat, Bhaderwah (often called Mini Kashmir) and Jai Valley offer untouched cedar forests and peaceful rivers.`,
      },
      {
        heading: '2. Matching the Destination to Your Group',
        body: `A trip with grandparents and young kids needs shorter driving legs, scenic riverside spots like Pahalgam or Khajjiar, and zero rush. A college or friends' reunion thrives on high-altitude mountain passes, bonfires, and places like Leh, Nubra Valley, or Manali–Sissu.`,
      },
      {
        heading: '3. Let the Expert Guide You',
        body: `Not sure which circuit fits your dates, group size, and budget? Message us on WhatsApp (+91 9906336494). Our owner will listen to your constraints and suggest the exact places that will make your group happiest.`,
      },
    ],
    faqs: [
      {
        q: 'Can you help us choose between Kashmir, Himachal, Patnitop, and Leh based on our dates?',
        a: 'Yes! Just tell us your travel month, number of days, and group size on WhatsApp (+91 9906336494), and our owner will guide you personally.',
      },
    ],
  },
];
