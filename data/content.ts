
import { Section, Template, TrackerTask } from '../types';

export const knowledgeBaseSections: Section[] = [
  {
    id: 'foundations',
    title: '1. Foundations & Psychology',
    category: 'Core Strategy',
    blocks: [
      { type: 'heading', content: 'Customer Psychology Breakdown' },
      { type: 'paragraph', content: 'Success in Tier-3 cities requires understanding the local diner\'s mindset. Visuals are paramount—"We eat with our eyes first." Warm colors like red and orange stimulate appetite, while green signals freshness.' },
      { type: 'highlight', content: 'Stat: High-quality food photography can boost item sales by ~30%.' },
      { type: 'list', items: [
        'Visuals: Use "flat lay" (overhead) shots for spreads and 45° angles for stacked items (burgers).',
        'Trust: 94% of people base dining decisions on reviews. ~87% ignore restaurants under 3 stars.',
        'Mobile First: >80% of searches happen on phones. If your menu is a PDF or site loads slow (>2s), you lose them.'
      ]},
      { type: 'heading', content: 'Tier-3 Business Reality' },
      { type: 'paragraph', content: 'Margins are thin (net 5-15%). Owners treat restaurants as personal ventures, not data-driven businesses. Agencies must bridge this gap with simple metrics (footfall, calls) rather than complex ROAS initially.' }
    ]
  },
  {
    id: 'marketing-framework',
    title: '2. Marketing Framework',
    category: 'Core Strategy',
    blocks: [
      { type: 'heading', content: 'The Agency Blueprint' },
      { type: 'list', items: [
        'Audit: Review financials, menu mix, and online presence.',
        'USP Extraction: Find the "Only X in City" angle.',
        'Offer Engineering: Create deals that fit local culture (e.g., Family Combos).',
        'Content Strategy: Define pillars (Foodie, BTS, Story).',
        'Distribution: Google Business (Organic) + Meta Ads (Paid).',
        'Retention: WhatsApp automation and Review management.'
      ]},
      { type: 'note', content: 'This framework is cyclical. Review performance monthly and adjust offers based on best-sellers.' }
    ]
  },
  {
    id: 'offer-engineering',
    title: '3. Offer Engineering',
    category: 'Revenue',
    blocks: [
      { type: 'heading', content: 'Structuring Profitable Deals' },
      { type: 'table', headers: ['Strategy', 'Description', 'Example'], rows: [
        ['Lunch Thalis', 'Fixed price for quick turnaround.', 'Veg Thali @ ₹129'],
        ['Family Combos', 'Increases ticket size.', 'Family Feast (4 pax) @ ₹899'],
        ['Early Bird', 'Fills seats during off-peak (6-7 PM).', '15% Off before 7 PM'],
        ['Anchor Pricing', 'High price item makes others look cheap.', 'Lobster ₹799 vs Pasta ₹299']
      ]},
      { type: 'paragraph', content: 'Avoid "Dollar Sign Obsession": Remove currency symbols on menus (299 vs ₹299) to reduce price pain. Use charm pricing (ending in 9) sparingly but effectively.' }
    ]
  },
  {
    id: 'google-business',
    title: '4. Google Business Profile',
    category: 'Execution',
    blocks: [
      { type: 'paragraph', content: 'For local dining, GBP is more critical than Instagram. It captures high-intent traffic ("restaurants near me").' },
      { type: 'checklist', items: [
        'Claim & Verify listing immediately.',
        'NAP Consistency: Name, Address, Phone must match everywhere.',
        'Photos: Upload 15+ initial photos (Interior, Exterior, Menu, Staff).',
        'Updates: Post weekly offers as "Google Updates".',
        'Reviews: Respond to ALL reviews. Keywords in responses help SEO.'
      ]}
    ]
  },
  {
    id: 'social-ads',
    title: '5. Social Media & Ads',
    category: 'Execution',
    blocks: [
      { type: 'heading', content: 'Content Strategy' },
      { type: 'list', items: [
        'Reels: Kitchen BTS (sizzle sounds), Chef tips, Plating videos.',
        'Static: High-res food close-ups, User Generated Content (UGC).',
        'Frequency: 3-4 times per week minimum.'
      ]},
      { type: 'heading', content: 'Meta Ads Funnel' },
      { type: 'paragraph', content: 'Start with Awareness (Radius targeting 10km). Retarget engagers with an Offer. Use "Click to WhatsApp" as the primary conversion goal for bookings.' }
    ]
  },
  {
    id: 'website-dev',
    title: '6. Website Development',
    category: 'Tech',
    blocks: [
      { type: 'heading', content: 'High-Converting Structure' },
      { type: 'paragraph', content: 'Tier-3 sites need speed and simplicity. Avoid heavy animations.' },
      { type: 'list', items: [
        'Hero: Mouth-watering image + "Reserve Table" button.',
        'Menu: HTML text (not PDF). Searchable and categorized.',
        'Social Proof: Embedded Google Reviews widget.',
        'Footer: Map embed, Hours, Click-to-Call.'
      ]},
      { type: 'highlight', content: 'SEO Tip: Use URL structures like /menu, /contact-rew-city. Use Schema markup for "Restaurant" to show menu items in search results.' }
    ]
  },
  {
    id: 'agency-ops',
    title: '7. Agency Operations',
    category: 'Business',
    blocks: [
      { type: 'heading', content: 'Pricing Models (Tier-3)' },
      { type: 'table', headers: ['Tier', 'Price Range', 'Inclusions'], rows: [
        ['Basic', '₹12k - 15k', 'Social Maintenance, Basic GBP'],
        ['Growth', '₹25k - 30k', 'Ads Mgmt, Shoots, Community Mgmt'],
        ['Performance', '₹40k+', 'Full Stack, CRM, Custom Dev']
      ]},
      { type: 'heading', content: 'Client Acquisition' },
      { type: 'paragraph', content: 'Best method: The "Cold Walk-In Audit". Walk in, eat, then leave a printed 1-page audit showing their missing opportunities (e.g., "You have 50 reviews, competitor has 500").' }
    ]
  }
];

export const templates: Template[] = [
  {
    id: 'audit-checklist',
    title: 'Restaurant Audit Checklist',
    description: 'Use this for the initial "Cold Walk-In" or first client meeting.',
    category: 'Checklist',
    content: `AUDIT CHECKLIST

1. GOOGLE PRESENCE
[ ] Is the business claimed?
[ ] Are hours accurate?
[ ] Are there >10 photos?
[ ] Score of latest 5 reviews?

2. SOCIAL MEDIA
[ ] Last post date?
[ ] Quality of photos (Professional vs Amateur)
[ ] Engagement rate (Likes/Followers)

3. MENU & PRICING
[ ] Is the menu online (HTML vs PDF)?
[ ] Are high-margin items highlighted?
[ ] Is there a "Family Combo" or "Thali"?

4. WEBSITE
[ ] Mobile load speed (<3s?)
[ ] "Call Now" button visible instantly?
[ ] Reservation form works?`
  },
  {
    id: 'whatsapp-script',
    title: 'Review Request Script (WhatsApp)',
    description: 'Send 24 hours after dining.',
    category: 'Script',
    content: `Hi [Name]! 👋

Thank you for dining with us at [Restaurant Name] yesterday. We hope you loved the [Dish Name]! 🍛

We are a small local team, and your support means the world. Could you take 30 seconds to leave us a star rating?

[Link to Google Review]

Show this message next time you visit for a complimentary [Dessert/Drink]! 🍦

Warm regards,
[Owner Name]`
  },
  {
    id: 'shoot-list',
    title: '1-Hour Photoshoot Shot List',
    description: 'Efficient list for monthly content shoots.',
    category: 'SOP',
    content: `SETUP (10 mins)
- Lighting check (Natural window light preferred)
- Props: Napkins, fresh ingredients, wooden boards

THE SHOTS (40 mins)
1. [ ] Hero Dish 1 (45° angle)
2. [ ] Hero Dish 1 (Top-down flat lay)
3. [ ] Chef finishing the plate (Action)
4. [ ] Steam/Sizzle shot (Video + Photo)
5. [ ] Drink pour shot
6. [ ] Ingredient spread (Raw spices/veg)
7. [ ] Staff smiling at camera
8. [ ] Wide interior shot (capture ambience)
9. [ ] Exterior facade
10. [ ] Close up of texture (Crispy/Saucy)

WRAP (10 mins)
- Review shots with owner
- Pack up`
  },
  {
    id: 'ad-funnel',
    title: 'Meta Ads Funnel Checklist',
    description: 'Setup guide for Facebook/Instagram campaigns.',
    category: 'Checklist',
    content: `CAMPAIGN 1: AWARENESS (Local Fame)
- Objective: Awareness / Reach
- Targeting: City + 10km Radius
- Interest: Foodies, Zomato, Swiggy
- Creative: Sizzle Video or "Did You Know?" Reel
- Budget: ₹200-300/day

CAMPAIGN 2: CONVERSION (Bookings)
- Objective: Traffic / Messages (Click-to-WhatsApp)
- Targeting: Retarget Video Viewers (50%+) & Site Visitors
- Creative: High-res food photo + "Book Now" button
- Offer: "Free Dessert" or "15% Off Weekday Lunch"
- Budget: ₹300-500/day

METRICS TO WATCH
[ ] CTR > 1.5%
[ ] Cost Per Msg < ₹30
[ ] Frequency < 4 (Avoid fatigue)`
  },
  {
    id: 'website-sop',
    title: 'Website Dev Standard Operating Procedure',
    description: 'Ensure quality and speed for client sites.',
    category: 'SOP',
    content: `PHASE 1: CONTENT (Day 1-3)
[ ] Collect Menu (text format), Prices, Hours
[ ] Get Logo (SVG/PNG) and Brand Colors
[ ] Select 5 Hero Images

PHASE 2: BUILD (Day 4-10)
[ ] Install WordPress + Elementor (or Webflow)
[ ] Create "Menu" Page (HTML Text, no PDFs)
[ ] Embed Google Maps in Footer
[ ] Add "Reserve Table" Floating Button (WhatsApp Link)

PHASE 3: OPTIMIZE (Day 11-12)
[ ] Compress all images (<100kb)
[ ] Add Meta Titles ("Best Restaurant in [City]")
[ ] Add Schema Markup (LocalBusiness)
[ ] Test on Mobile (Galaxy S20 / iPhone size)

LAUNCH CHECKLIST
[ ] Google Analytics connected
[ ] Favicon added
[ ] All links tested`
  },
  {
    id: 'monthly-report',
    title: 'Monthly Client Report Structure',
    description: 'Send this on the 1st of every month.',
    category: 'Framework',
    content: `MONTHLY PERFORMANCE REPORT
Client: [Name] | Month: [Month]

1. KEY WINS
- "Reached 10,000 locals on Instagram"
- "Generated 45 table bookings via WhatsApp"
- "Improved Google Rating from 4.1 to 4.3"

2. DIGITAL METRICS
- Google Maps Views: [Number] (vs last month)
- Calls/Directions: [Number]
- Instagram Reach: [Number]
- Ad Spend: ₹[Amount] | ROI: [Estimate]

3. CONTENT HIGHLIGHTS
[Paste top 3 best performing photos/reels]

4. NEXT MONTH STRATEGY
- Upcoming Festival: [Name]
- New Offer: [Offer details]
- Focus: [e.g., Driving Weekday Lunch]`
  }
];

export const initialTasks: TrackerTask[] = [
  { id: '1', task: 'Conduct Competitor Analysis', status: 'completed', phase: 'Audit & Strategy' },
  { id: '2', task: 'Define Target Audience Persona', status: 'completed', phase: 'Audit & Strategy' },
  { id: '3', task: 'Claim Google Business Profile', status: 'in-progress', phase: 'Setup', kpi: 'Verification' },
  { id: '4', task: 'Optimize Menu for Delivery', status: 'pending', phase: 'Setup' },
  { id: '5', task: 'Schedule Food Photoshoot', status: 'pending', phase: 'Content', kpi: '20 Photos' },
  { id: '6', task: 'Launch Awareness Ads', status: 'pending', phase: 'Marketing', kpi: 'CPM < ₹100' },
  { id: '7', task: 'Collect First 10 Reviews', status: 'pending', phase: 'Marketing', kpi: '4.5+ Rating' },
];
