// =====================================================================
//  PIVOTAL ASSETS — all text, media and settings live in this one file
// =====================================================================

// ---- Settings -------------------------------------------------------
export const SETTINGS = {
  // Put the Gmail address here and enquiries are emailed via FormSubmit (free, no account).
  // The first enquiry sends a one-time confirmation email to this address — click it once.
  formEmail: '',
  phones: [{ label: '+91 88823 11364', tel: '+918882311364' }, { label: '+91 73036 67600', tel: '+917303667600' }],
  whatsapp: '918882311364',
  email: 'info.pivotalassets@gmail.com',
  address: 'Alt F, 4th Floor, JMD Tower, Empire Square, MG Road, Gurgaon – 122001',
  social: { facebook: '', instagram: '', x: '', linkedin: '' }, // paste URLs; empty = hidden
  stats: [ // section stays hidden until real values are filled in
    { label: 'Years of Experience', value: null }, { label: 'Awards', value: null },
    { label: 'Customers', value: null }, { label: 'Projects', value: null }
  ],
  founder: null,   // { name, role, photo, message }
  team: [],        // [{ name, role, photo }]
  milestones: []   // [{ year, text }]
};

// ---- Media (all AI-generated visuals, stored in /public) -------------
export const loop = (name) => `/media/loops/${name}.mp4`;     // short seamless video loops
export const still = (name) => `/media/stills/${name}.jpg`;   // still frames / renders

// The scroll-controlled journey: 346 frames (12 fps) from the AI footage.
// Desktop frames are 1280×720; phone frames are a 432×720 portrait crop.
export const JOURNEY = {
  frames: 346,
  desktop: (i) => `/journey/d/${String(i).padStart(4, '0')}.webp`,
  mobile: (i) => `/journey/m/${String(i).padStart(4, '0')}.webp`,
  // Story beats. from/to are scroll progress (0 → 1). `level` shows the floor counter while building.
  beats: [
    { from: 0, to: 0.12, kicker: 'Gurugram · Delhi NCR', title: 'Stress-Free Property Ownership Starts Here', text: 'We manage your property like it’s our own', cta: true },
    { from: 0.15, to: 0.28, kicker: 'Rising, floor by floor', title: 'Your Real Estate Partner for Long-Term Success', text: "Whether you're renting, selling, or managing a portfolio", align: 'right' },
    { from: 0.31, to: 0.4, kicker: 'Topped out', title: 'Pivotal Assets: Where Clarity Meets Class.' },
    { from: 0.44, to: 0.56, kicker: 'After dark', title: 'Real Estate That Moves with the Pulse of NCR', text: 'Whether you’re chasing ultra-luxury, growth pockets, or off-market treasures.', align: 'right' },
    { from: 0.6, to: 0.72, kicker: 'Why Choose Us', title: 'Because we’ve walked the path of starting from zero and know what it really demands.' },
    { from: 0.8, to: 1.2, kicker: 'About Us', about: true, title: 'Welcome to Pivotal Assets – Where Gurgaon Grows with You',
      paras: ['In the bustling core of India’s hottest real estate scene, Pivotal Assets goes beyond simple property dealings. We’re the ones shaping growth for a fresh wave of go-getters.',
        'Our focus is on those building wealth from scratch—entrepreneurs, tech innovators, creative minds, and driven professionals who see real estate as more than walls and floors. It’s about crafting a future.'] }
  ],
  // HUD chapter labels by progress
  chapters: [[0, 'Groundbreaking'], [0.08, 'Rising floor by floor'], [0.29, 'Topping out'], [0.34, 'Golden hour to dusk'], [0.5, 'Approaching the residence'], [0.66, 'Through the glass'], [0.76, 'The residence']],
  buildEnd: 0.3 // the floor counter runs 0 → 40 until here
};

// ---- Floor explorer (illustrative showcase) ------------------------
// Polygons are traced over the tower render (explorer.jpg) in the original 1920×1080 frame space;
// the image shows the region x 600–1600, so the SVG viewBox is "600 0 1000 1080".
export const EXPLORER = {
  image: '/media/stills/explorer.jpg',
  viewBox: '600 0 1000 1080',
  floors: [
    { level: '39–40', name: 'Sky Penthouse', plan: 'ph', area: 'Rooftop infinity pool & sky lounge', poly: '832,192 1000,152 1385,122 1373,290 816,290' },
    { level: '37–38', name: 'Signature 4 BHK', plan: '4', area: 'Wraparound glass balconies', poly: '816,290 1373,290 1360,375 828,375' },
    { level: '35–36', name: '4 BHK Sky Residence', plan: '4', area: 'Skyline-facing living', poly: '828,375 1360,375 1347,460 839,460' },
    { level: '33–34', name: '3 BHK + Study', plan: '3', area: 'Corner living room', poly: '839,460 1347,460 1334,545 851,545' },
    { level: '31–32', name: '4 BHK Residence', plan: '4', area: 'Twin sit-out balconies', poly: '851,545 1334,545 1320,630 862,630' },
    { level: '29–30', name: '3 BHK Residence', plan: '3', area: 'Garden & pool views', poly: '862,630 1320,630 1307,715 874,715' },
    { level: '27–28', name: '3 BHK + Study', plan: '3', area: 'Family layout', poly: '874,715 1307,715 1294,800 885,800' }
  ]
};

// ---- Markets --------------------------------------------------------
export const MARKETS_INTRO = {
  title: 'Pivotal Assets – Real Estate That Moves with the Pulse of NCR',
  text: 'At Pivotal Assets, we don’t just sell properties—we craft smart moves for dreamers, investors, and legacy-builders across Delhi NCR. Whether you’re chasing ultra-luxury, growth pockets, or off-market treasures, here’s how we’ve made each city our playground:'
};
export const MARKETS = [
  { name: 'Gurgaon', tag: 'The Goldmine of New India', text: 'Where glass towers meet green views. We’ve helped visionaries tap into booming micro-markets like Golf Course Extension, Dwarka Expressway, and Sector 79. Think high returns, rapid appreciation, and lifestyle envy. For investors? It’s the place where every square foot tells a success story.', chips: ['Golf Course Extension', 'Dwarka Expressway', 'Sector 79'] },
  { name: 'Noida', tag: 'The Next-Gen Engine', text: 'IT hubs, MNC energy, and mega infrastructure. From Noida Extension to Sector 150, Pivotal Assets is turning plots into powerful portfolios. It’s the Gen Z favorite: stylish, smart, and surging. For you? It’s where growth gets personal.', chips: ['Noida Extension', 'Sector 150'] },
  { name: 'Delhi', tag: 'The Pulse and Prestige', text: '', chips: [] }, // the old site has no Delhi paragraph — add one here
  { name: 'Faridabad & Ghaziabad', tag: 'The Underdog Surge', text: 'Quietly rising, deeply rewarding. Our investments in these corridors have surprised even seasoned players. Affordable entry, solid rental value, and strong appreciation. It’s where Pivotal Assets plays the long game—and wins.', chips: ['Affordable entry', 'Rental value', 'Appreciation'] }
];

// ---- Services -------------------------------------------------------
export const SERVICES = [
  { short: 'Luxury Homes', video: 'penthouse', poster: 'living', title: 'Luxury Homes in Prime Locations', text: 'Pivotal Assets offers a curated portfolio of ultra-modern, luxury residences in Gurgaon’s most prestigious neighborhoods. Whether you’re upgrading your lifestyle or investing in long-term value, our high-end properties feature exceptional design, top-class amenities, and unmatched location advantages. Each home is handpicked for clients who demand elegance, privacy, and status. With our experienced advisors and seamless service, we ensure you experience luxury not just in where you live—but how you get there. Step into a lifestyle upgrade with homes that are built to impress and designed for those who expect more from life.' },
  { short: 'Smart Investments', video: 'rise', poster: 'frame', title: "Smart Investments in Gurgaon's Growth Zones", text: 'With Gurgaon evolving into a financial and tech powerhouse, Pivotal Assets helps you tap into the city’s fastest-growing real estate pockets. Our investment advisory team identifies emerging micro-markets with high ROI potential—perfect for long-term investors and first-time buyers alike. From pre-leased assets to plotted developments and residential hotspots, we guide you through every step with market insights and risk-mapped strategies. We don’t just sell you property—we help you build wealth. Whether you’re planning to hold, flip, or diversify, our smart investment services make your capital work smarter.' },
  { short: 'Commercial Spaces', photo: 'imageB', title: 'Commercial Spaces for Startups & Established Brands', text: 'Pivotal Assets connects businesses with commercial spaces that spark growth—be it for creative studios, co-working environments, retail boutiques, or full-fledged corporate offices. We understand that the right space sets the tone for your brand, culture, and productivity. That’s why we tailor property searches to your business vision, budget, and expansion plans. From plug-and-play office units to raw spaces you can shape, we ensure speed, transparency, and flexibility. Whether you’re starting fresh or scaling up, our commercial leasing and buying solutions put your venture on the map, right where it needs to be.' },
  { short: 'Off-Market Deals', video: 'night', poster: 'night', title: 'Off-Market & Quiet Deals for Strategic Buyers', text: 'Some of the best deals never make it to public listings—and that’s where Pivotal Assets steps in. Our network gives clients access to off-market and under-the-radar properties ideal for investors and HNIs who move discreetly and decisively. Whether it’s a high-value estate, land bank, or corporate asset, we provide verified opportunities that others don’t see. These confidential transactions are handled with utmost privacy, legal clarity, and speed. If you’re someone who prefers exclusivity and staying ahead of the curve, our silent listings and private deals service is tailored for you.' },
  { short: 'Try Before You Buy', video: 'balcony', poster: 'balcony', title: 'Residential & Commercial Rentals to ‘Try Before You Buy’', text: 'Not ready to commit? Pivotal Assets helps you rent premium homes and commercial spaces across Gurgaon—ideal for testing the neighborhood, scaling your business, or relocating without pressure. Our rental listings are vetted for quality, value, and convenience. For residential clients, we offer lifestyle-matching services; for businesses, we suggest flexible lease options aligned with your growth plans. Plus, our “Try Before You Buy” option lets you explore a space short-term before converting it into a permanent purchase. No guesswork, no regrets—just the right fit at the right time.' }
];

// ---- Why choose us --------------------------------------------------
export const WHY = {
  lead: 'Because we’ve walked the path of starting from zero and know what it really demands.',
  paras: [
    'Here at Pivotal Assets, it’s not about flipping properties—it’s about syncing with the drive of today’s trailblazers. You’ve hustled with clear goals, grit, and gutsy calls, so you deserve a real estate ally who keeps up, grasps your rhythm, and brings sharp thinking to the table.',
    'This isn’t just another transaction for you. It’s about claiming an identity, growing assets that evolve alongside your life, and creating spaces that echo your story. Think of that first penthouse with killer views, a property primed for solid returns, or a standout office that vibes with your brand—we hand-select each one, keeping an eye on worth, spot, daily living, and future gains.'
  ],
  points: [
    ['build', 'We think like builders', "We grasp funding, smart leveraging, and keeping the momentum going. Our guidance isn't generic market talk; it's tuned to your aims, focused on payoffs, and shaped around your personal financial path."],
    ['key', 'We open exclusive doors', 'Thanks to our tight-knit local connections, hidden gems, and developer partnerships, you get first dibs on private sales, fresh launches, and scarce finds that stay off the public grid.'],
    ['lock', 'We prioritize privacy', 'Big moves need rock-solid trust. From initial chats to final paperwork, we keep things confidential, clear, and hassle-free.'],
    ['gem', 'We select with style in mind', 'Your choices say a lot about you and your world. We dig deeper than blueprints, zeroing in on design vibes, flow, and real growth potential.'],
    ['bolt', 'We act swiftly and spot-on', "Your time's too precious for delays. Let our crew tackle the admin, haggling, checks, and legals, so you zero in on the choices that matter."],
    ['pin', "We're Gurgaon natives", 'Living and breathing this city, we feel its rhythm—from Golf Course Road and its extensions to emerging New Gurgaon spots, from Cyberhub buzz to DLF Pinnacle prestige. We spot rising trends early.']
  ]
};

// ---- Tools ------------------------------------------------------------
export const TOOLS_INTRO = {
  title: 'Your Dream, Backed by Strategy – Tools That Turn Vision into Value',
  text: 'At Pivotal Assets, we don’t just toss options your way. We arm you with the smarts, perspectives, and tools to shift dreams into savvy, profitable steps. Here’s how we make it happen:'
};
export const TOOLS = [
  ['ROI Clarity Compass', 'Prices are one thing; real upside is another.', 'We lay out growth in value, rental earnings, and lasting wealth buildup in an easy-to-grasp visual.', 'Watch your stake expand over time, fueling whatever comes next.'],
  ['Lifestyle Alignment Matrix', 'A place should fit your world, not the other way around.', "We match spots to your rhythm, traits, and goals—whether that's quiet luxury, seclusion, ease, or something timeless.", 'Imagine starting days with Aravali hill panoramas or winding down in a lively, connected community.'],
  ['Elite Access Program', 'Get eyes on the hidden stuff.', 'Jump into private luxury picks, developer reserves, and sought-after investments that skip the open market.', 'Grab the uncommon. Act pre-trend. Lead the pack.'],
  ['Buy vs. Lease Intelligence', 'Balance flexibility with smart money moves.', 'We crunch current flows against owning perks to guide your call, especially on big commercial plays.', "Numbers don't lie—build that assurance."],
  ['Tax-Optimized Structuring', 'Buy wisely, and keep the edge long-term.', "Solo or partnership? Personal or business? We steer toward setups that cut taxes and shield what you've built.", 'Lock in now, protect for later.'],
  ['Next-Zone Radar', "Chase where the action's headed, not where it's stuck.", "With solid stats, upcoming plans, and insider pipelines, we point you to Gurgaon's rising stars early.", 'See your spot become a winner while others catch up.']
];

// ---- Lifestyle reel (video tiles) --------------------------------------
export const LIFESTYLE = [
  { video: 'rooftop', poster: 'rooftop', label: 'Rooftop infinity pool' },
  { video: 'penthouse', poster: 'living', label: 'Double-height living' },
  { video: 'night', poster: 'night', label: 'Evenings, elevated' },
  { video: 'balcony', poster: 'balcony', label: 'Sky-high balconies' },
  { video: 'rise', poster: 'frame', label: 'Built to impress' }
];

// ---- Testimonials ----------------------------------------------------------
export const TESTIMONIALS = [
  ['Raghav Sharma', 'Founder & CEO, FinTech Startup', 'As someone dipping into luxury homes for the first time, I wanted more than measurements—I needed folks who got my speed and dreams. Pivotal Assets nailed it with spot-on tips, top-shelf options, and a crew that treats your goals like their own, not just a sale.'],
  ['Shalini Bansal', 'Angel Investor & Tech Advisor', "I've dealt with agents nationwide, but the polish and insight from Pivotal Assets stand out. They landed me a sleek commercial unit in DLF Phase V that wasn't even on the market. The whole process? Quick, low-key, and perfectly aligned with what I was after."],
  ['Kunal Mehra', 'Entrepreneur, Dubai', "Handling a purchase from abroad as an NRI had me wary, but Pivotal Assets flipped the script. Virtual tours, thorough checks, and deal closure—all done openly and accurately. They're more like strategic partners than typical brokers."],
  ['Ayesha Singh', 'VP - Strategy, MNC', "That initial property buy seemed daunting, but Pivotal Assets turned it into something exciting. Straight talk, no hard sell—just facts, guidance, and results I can stand by. They're my repeat choice for sure."],
  ['Rohit S.', 'Gurgaon', "Hunting for a rental spot was stressing me out until Pivotal Assets stepped in. They zeroed in on my needs and hooked me up fast with an ideal place. The journey from viewing to signing was effortless, pro, and upfront. It's not just a rental; it's home base. If you're after quality rentals, these are your people!"]
];

export const CONTACT_INTRO = {
  title: 'Get in touch with us',
  text: 'Have a question or need more information about our services or listings? Fill out the enquiry form below, and our team will get back to you as soon as possible.'
};
