/*
 * better&bad \u2014 section pages as Wix custom elements, in the same design system as The Better Map.
 *   <bb-policy>     Fix it: proposal series with status
 *   <bb-book-club>  Big ideas from big books
 *   <bb-explore>    The whole library, filterable
 *   <bb-lenses>     Stories behind the data (sits under the See the World Shiny app)
 *   <bb-about>      Who Jack is and why this exists
 *
 * Posts arrive live from Velo page code as a JSON "posts" attribute (Blog/Posts collection),
 * so new posts show up on their own. A snapshot baked in at build time covers the editor and any failure.
 * Subscribe buttons dispatch "bb-subscribe"; page code opens the Newsletter lightbox.
 *
 * Build: python3 wix/map/build.py  ->  wix/map/bb-pages.js
 */
(() => {
  const SITE = 'https://www.betterandbad.com';
  const MAP = SITE + '/';
  const road = (id) => `${SITE}/?road=${id}`;
  const SNAPSHOT = [{"slug":"i-ve-babysat-more-kids-than-maryland-allows","title":"I've Babysat More Kids Than Maryland Allows","excerpt":"New Mexico was the first state to make childcare free for everyone. It's over budget and adding co-pays. It's still working.","img":"eaae2c_c430c83211874433a85990cb41c61292~mv2.png","cats":["proposals"],"date":"2026-12-26","min":5},{"slug":"main-street-couldn-t-hire-now-it-won-t","title":"Main Street Couldn't Hire. Now It Won't.","excerpt":"Small-business hiring is down 76% from 2019, and the people still getting hired are paying for it.","img":"eaae2c_af2b7c3c2a2a48bd897c98490cede1d8~mv2.png","cats":["world"],"date":"2026-10-23","min":3},{"slug":"the-job-market-is-fine-if-you-already-have-one","title":"Welcome to the Clubhouse","excerpt":"Our labor market is fast becoming a clubhouse. If you're in, you're good. If you're on the outside looking in, good luck.","img":"eaae2c_71bb31389df54b22a784f8d87d0fcfe2~mv2.png","cats":[],"date":"2026-10-18","min":3},{"slug":"the-changing-world-order","title":"Ray Dalio Says the US Is at Stage 5 of 6","excerpt":"Ray Dalio studied 500 years of empires and says nations rise and fall in six stages. He puts the US at Stage 5.","img":"eaae2c_9d15c9be33e24ed9a3b6720650b75842~mv2.png","cats":["book"],"date":"2026-10-05","min":3},{"slug":"the-question-beneath-energy-independence","title":"The Ground Beneath US","excerpt":"Energy independence resurrects a timely, uncomfortable question: why do we treat the people who improve our country so poorly?","img":"eaae2c_8f635ec5cb584dd3a379882fcb8d9a59~mv2.png","cats":["world"],"date":"2026-01-25","min":2},{"slug":"what-is-poverty","title":"Help Me--and the U.S.--Define Poverty","excerpt":"Mollie Orshansky never meant to define poverty in America, but here we are.","img":"eaae2c_d2316da615c14c41aac9e82265dbc541~mv2.png","cats":["world"],"date":"2025-10-05","min":5},{"slug":"grandfamilies","title":"Grandma, Inc.","excerpt":"Grandma's made me rethink our welfare policy.","img":"eaae2c_1c93cd2ae78d4d54aa290a40bb12a03e~mv2.png","cats":["policy"],"date":"2025-08-10","min":4},{"slug":"a-bad-dollar","title":"A Weak Dollar","excerpt":"Having the global currency brings its own demise. Is the dollar's bad year a harbinger?","img":"eaae2c_612034679940425a824df86fdd5a2f29~mv2.png","cats":["world"],"date":"2025-07-19","min":2},{"slug":"debt-death-spiral","title":"Debt. Death. Spiral.","excerpt":"One way to understand our debt problem is to stop talking in abstractions and start itemizing the bill.","img":"eaae2c_32d98c5e2fda439fbd8cf81b356714dc~mv2.png","cats":["proposals"],"date":"2025-05-26","min":2},{"slug":"end-the-fed","title":"We Started a Country Over a Tea Tax. This One's Worse","excerpt":"In 1609, a 73-year-old priest went to jail for calling it theft. We call it monetary policy.","img":"eaae2c_cfea233df3694b11b7acf3bfee90891f~mv2.png","cats":["policy","corruption"],"date":"2025-05-03","min":5},{"slug":"liberation-day-tariffs","title":"Reciprocal Tariffs: A Misnomer of the Highest Degree","excerpt":"Trump's reciprocal tariffs aren't reciprocal or tariffs.","img":"eaae2c_80883162fa444ba699648e3dd87f6f60~mv2.png","cats":["policy"],"date":"2025-04-15","min":2},{"slug":"american-s-well-being-is-better-than-advertised","title":"Wages Are Higher Than Reported","excerpt":"Unpopular truth: inflation is less than stated, making income growth higher.","img":"eaae2c_68f59c67c2c140dcb1659d24c92386d5~mv2.png","cats":["world"],"date":"2025-02-20","min":3},{"slug":"burgernomics-what-big-mac-prices-say-about-int-l-economics","title":"The Burger That Explains the World","excerpt":"McDonald's never meant to revolutionize economics, but the Big Mac has done exactly that.","img":"eaae2c_8e42f9b96d514bd2a038821342fbfd19~mv2.png","cats":["world"],"date":"2024-11-30","min":4},{"slug":"the-us-census-political-power","title":"The US Census: Political Power & $$","excerpt":"A headcount determines over a $T in aid and political power for the next decade. Here are its insights.","img":"eaae2c_8097f81821d047358aa6b8c5cfec9da9~mv2.png","cats":["world"],"date":"2024-10-24","min":4},{"slug":"a-blind-politician-is-a-moral-politician","title":"Blind Trusts","excerpt":"Before we get mad at another celebrity, can we first stop politicians from leaching millions from us?","img":"eaae2c_12c63ff661fa4521a847f00c95439af3~mv2.jpg","cats":["proposals","corruption"],"date":"2024-10-17","min":4},{"slug":"vars-interpreting-voodoo","title":"Interpreting Voodoo","excerpt":"Macroeconomics was once described to me as voodoo. Nobody can agree on how it works.","img":"eaae2c_1a474120a5f8486e87e8a8cab8507c19~mv2.jpeg","cats":["world"],"date":"2024-10-17","min":3},{"slug":"our-greatest-threat-ourselves","title":"Our Greatest Threat Is...Ourselves?","excerpt":"More than terrorists, cyber-attacks, or nuclear war, it's our debt that keeps our Department of Defense up at night.","img":"eaae2c_b841b9b7e4734ba6ab67a72c5b5f7e4e~mv2.jpg","cats":["world"],"date":"2024-10-17","min":5},{"slug":"when-you-give-a-government-a-program","title":"When You Give a Government a Program","excerpt":"Structural unemployment and autarky have our government taking a hands-on approach to designing American industry.","img":"eaae2c_17bf539a57b842378cc075e562f74b2a~mv2.jpeg","cats":["proposals"],"date":"2024-10-17","min":6},{"slug":"the-myth-of-american-inequality","title":"The Government's Favorite Statistic Is Lying to You","excerpt":"How we define poverty is so backwards it'll have you rethinking fairness and equality in the US.","img":"eaae2c_e43a2765a3a5421699060b65222b4373~mv2.png","cats":["income"],"date":"2024-10-17","min":3},{"slug":"there-re-levels-to-this","title":"Half the World Escaped Poverty. Our Language Never Caught Up.","excerpt":"Hans Rosling's Factfulness shows the world moves through four levels of development, and our words for 'rich' and 'poor' never caught up.","img":"eaae2c_29c3ae2796954c06a3ffeea7dd7dbf62~mv2.png","cats":["book","world"],"date":"2024-10-17","min":4},{"slug":"occupational-licensing","title":"Income Policy #1: Occupational Licensing","excerpt":"We made it too hard for low-income people to find work.","img":"eaae2c_49651f604d354d429708bc0e9a714319~mv2.jpeg","cats":["income","proposals"],"date":"2024-10-17","min":4},{"slug":"welfare-payments","title":"Income Policy #2: Welfare Payments","excerpt":"Unemployment pays middle-class wages. Welfare was created as a path to re-employment. It should be one again.","img":"eaae2c_a7ba8d8dc2264bc7b1af4f16c822f0df~mv2.png","cats":["income","proposals"],"date":"2024-10-17","min":3},{"slug":"school-choice","title":"Income Policy #3: School Choice","excerpt":"Give families the tuition and let schools compete for students. Let the dollar follow the kid.","img":"eaae2c_fb7775fe17d64712852f0e8387dc2c7f~mv2.jpeg","cats":["income","policy","proposals"],"date":"2024-10-17","min":4},{"slug":"america-s-dog","title":"The Dog of America","excerpt":"In Demon Copperhead, Barbara Kingsolver moves David Copperfield to opioid-era Appalachia and dares us to confront our complicity.","img":"eaae2c_8fde70b0ee574e3e8a36754da624484b~mv2.png","cats":["book","world"],"date":"2024-10-16","min":5},{"slug":"navigating-economic-policy-tips-and-advice-for-advocates","title":"Do We Owe Money to Aliens?!","excerpt":"Worse than the Decepticons, we owe ourselves.","img":"eaae2c_ffab9dbe9c9e40bba31864f45c8637ef~mv2.jpg","cats":["world"],"date":"2024-09-14","min":2}];

  // Wix blog category ids -> short names
  const CAT = {
    '2e3ceec9-227a-4927-9532-4082cfa5ee3a': 'book', '8dd05319-1328-4cb4-9f4c-9a706ade187c': 'income',
    '6826efce-9469-4842-b2fa-598bbecd258f': 'world', '149c2c63-52a7-4d96-b73a-9eac4bc3af5e': 'corruption',
    '5837fa5f-5893-4503-ba6b-27edd4f30e67': 'proposals', '36bb0dbe-8071-4b65-9668-3b9171c437cb': 'policy',
  };

  // Library taxonomy: slug -> [type, topic, region, road on the map]
  const TAX = {
    'what-is-poverty': ['Lens', 'Poverty & income', 'United States'],
    'american-s-well-being-is-better-than-advertised': ['Lens', 'Poverty & income', 'United States'],
    'grandfamilies': ['Lens', 'Family & childcare', 'United States', 'cliffs'],
    'main-street-couldn-t-hire-now-it-won-t': ['Lens', 'Work & jobs', 'United States', 'licensing'],
    'the-job-market-is-fine-if-you-already-have-one': ['Lens', 'Work & jobs', 'United States', 'licensing'],
    'burgernomics-what-big-mac-prices-say-about-int-l-economics': ['Lens', 'Money & trade', 'Global'],
    'a-bad-dollar': ['Lens', 'Money & trade', 'Global', 'money'],
    'vars-interpreting-voodoo': ['Lens', 'Money & trade', 'United States'],
    'our-greatest-threat-ourselves': ['Lens', 'Debt & budget', 'United States', 'debt'],
    'navigating-economic-policy-tips-and-advice-for-advocates': ['Lens', 'Debt & budget', 'United States', 'debt'],
    'the-us-census-political-power': ['Lens', 'Politics', 'United States'],
    'the-question-beneath-energy-independence': ['Lens', 'Energy', 'United States', 'energy'],
    'occupational-licensing': ['Policy', 'Poverty & income', 'United States', 'licensing'],
    'welfare-payments': ['Policy', 'Poverty & income', 'United States', 'cliffs'],
    'school-choice': ['Policy', 'Education', 'United States', 'schools'],
    'i-ve-babysat-more-kids-than-maryland-allows': ['Policy', 'Family & childcare', 'United States', 'licensing'],
    'end-the-fed': ['Policy', 'Money & trade', 'United States', 'money'],
    'liberation-day-tariffs': ['Policy', 'Money & trade', 'United States', 'growth'],
    'debt-death-spiral': ['Policy', 'Debt & budget', 'United States', 'debt'],
    'a-blind-politician-is-a-moral-politician': ['Policy', 'Politics', 'United States', 'trusts'],
    'when-you-give-a-government-a-program': ['Policy', 'Politics', 'United States'],
    'the-myth-of-american-inequality': ['Book', 'Poverty & income', 'United States', 'cliffs'],
    'there-re-levels-to-this': ['Book', 'Poverty & income', 'Global', 'growth'],
    'america-s-dog': ['Book', 'Poverty & income', 'United States', 'addiction'],
    'the-changing-world-order': ['Book', 'Politics', 'Global', 'debt'],
  };

  const BOOKS = {
    'the-changing-world-order': { book: 'The Changing World Order', author: 'Ray Dalio' },
    'there-re-levels-to-this': { book: 'Factfulness', author: 'Hans Rosling' },
    'america-s-dog': { book: 'Demon Copperhead', author: 'Barbara Kingsolver' },
    'the-myth-of-american-inequality': { book: 'The Myth of American Inequality', author: 'Phil Gramm, Robert Ekelund & John Early' },
  };

  const ROAD_NAME = { licensing: 'Let people work', cliffs: 'Make welfare a path back to work', schools: 'Let the dollar follow the kid', money: 'Separate money and state', debt: 'Stop the debt spiral', trusts: 'No trading on secrets', growth: 'Grow out of poverty', addiction: 'Treat addiction as illness', energy: 'Build energy abundance', housing: 'Legalize homes' };

  // ---------- helpers ----------
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const imgUrl = (v, w = 720, h = 450) => {
    if (!v) return '';
    let id = v;
    if (v.startsWith('wix:image://')) id = v.split('/')[3];
    else if (v.startsWith('http')) return v;
    return `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_c,q_80,enc_auto/${id}`;
  };
  const fmtMonth = (d) => { try { return new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' }); } catch (e) { return ''; } };
  const CURATED = {}; // short, hand-edited excerpts from the snapshot win over Wix's long auto-excerpts
  const normPost = (p) => ({
    slug: p.slug, title: p.title, excerpt: CURATED[p.slug] || (p.excerpt || '').trim(), img: p.img || p.coverImage || '',
    cats: (p.cats || p.categories || []).map((c) => CAT[c] || c), date: p.date || p.publishedDate || '', min: p.min || p.timeToRead || p.minutesToRead,
    url: `${SITE}/post/${p.slug}`,
  });
  SNAPSHOT.forEach((p) => { CURATED[p.slug] = p.excerpt; });
  const short = (s, n = 160) => (s.length > n ? s.slice(0, s.lastIndexOf(' ', n)) + '\u2026' : s);

  const CSS = `
  :host { display: block; width: 100%; --bg: #f5f0e8; --ink: #1a1a1a; --sub: #666666; --grid: #e8e0d0; --card: #fbf8f2;
    --see: #10b981; --fix: #f97316; --book: #6366f1; --fixInk: #c2410c; --bookInk: #4f46e5;
    --serif: 'Lora', Georgia, serif; --sans: 'Nunito', 'Nunito Sans', system-ui, sans-serif;
    color: var(--ink); background: var(--bg); font-family: var(--sans); -webkit-font-smoothing: antialiased; }
  * { box-sizing: border-box; }
  a { color: inherit; }
  .wrap { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
  section { padding: 64px 0; border-top: 1px solid var(--grid); }
  section.first { border-top: 0; padding-top: 56px; }
  .eyebrow { font: 800 12px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--sub); display: flex; align-items: center; gap: 8px; margin: 0 0 16px; }
  .eyebrow i { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
  h1, h2, h3 { font-family: var(--serif); font-weight: 400; margin: 0; letter-spacing: -.01em; }
  h1 { font-size: clamp(38px, 5.6vw, 64px); line-height: 1.06; }
  h2 { font-size: clamp(28px, 3.4vw, 40px); line-height: 1.12; }
  h3 { font-size: 21px; line-height: 1.3; }
  .lede { font: 400 19px/1.6 var(--serif); color: #333; max-width: 700px; margin: 18px 0 0; }
  .sub { color: var(--sub); font: 600 15px/1.55 var(--sans); }
  .quote { border-left: 4px solid var(--grid); padding: 4px 0 4px 18px; margin: 28px 0 0; font: italic 400 18px/1.55 var(--serif); color: #333; max-width: 720px; }
  .quote b { display: block; font: 700 13px/1.4 var(--sans); font-style: normal; color: var(--sub); margin-top: 6px; }
  .btns { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
  .btn { display: inline-flex; align-items: center; gap: 8px; min-height: 46px; padding: 0 22px; border-radius: 999px; font: 800 15px/1 var(--sans); text-decoration: none; cursor: pointer; border: 2px solid var(--ink); background: var(--ink); color: var(--bg); transition: transform .15s ease; }
  .btn:hover { transform: translateY(-1px); }
  .btn.ghost { background: transparent; color: var(--ink); }
  .btn:focus-visible, button:focus-visible, a:focus-visible, input:focus-visible { outline: 3px solid var(--book); outline-offset: 2px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 18px; margin-top: 28px; }
  .card { background: var(--card); border: 1px solid var(--grid); border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; text-decoration: none; transition: transform .15s ease, border-color .15s ease; }
  .card:hover { transform: translateY(-2px); border-color: #d9cdb8; }
  .card .im { aspect-ratio: 16 / 10; background: #efe8db center / cover no-repeat; }
  .card .bd { padding: 18px 20px 20px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
  .meta { font: 800 11px/1.3 var(--sans); letter-spacing: .1em; text-transform: uppercase; color: var(--sub); display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; flex: none; }
  .d-Lens { background: var(--see); } .d-Policy { background: var(--fix); } .d-Book { background: var(--book); }
  .card h3 { font-size: 20px; }
  .card p { font: 400 15px/1.55 var(--serif); color: #444; margin: 0; }
  .card .foot { margin-top: auto; padding-top: 10px; display: flex; justify-content: space-between; gap: 10px; font: 700 13px/1.3 var(--sans); color: var(--sub); }
  .card .go { color: var(--ink); font-weight: 800; }
  .roadlink { display: inline-flex; align-items: center; gap: 6px; font: 800 13px/1.3 var(--sans); text-decoration: none; border-bottom: 2px solid var(--fix); }
  .status { display: inline-flex; align-items: center; font: 800 11px/1 var(--sans); letter-spacing: .06em; text-transform: uppercase; padding: 6px 10px; border-radius: 999px; background: #efe8db; color: var(--ink); white-space: nowrap; }
  .st-start { background: var(--ink); color: var(--bg); } .st-traction { background: #d1fae5; } .st-proposed { background: #ffedd5; } .st-debated { background: #e0e7ff; } .st-radical { background: #fde2e2; }
  .series { margin-top: 40px; }
  .series:first-of-type { margin-top: 28px; }
  .shead { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; padding-bottom: 14px; border-bottom: 2px solid var(--ink); }
  .shead .k { font: 800 12px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--fixInk); }
  .shead h2 { font-size: clamp(24px, 2.6vw, 30px); margin-top: 8px; }
  .rows { display: flex; flex-direction: column; }
  .row { display: grid; grid-template-columns: 150px 1fr auto; gap: 22px; align-items: center; padding: 20px 0; border-bottom: 1px dashed var(--grid); text-decoration: none; }
  .row .im { width: 150px; aspect-ratio: 4 / 3; border-radius: 12px; background: #efe8db center / cover no-repeat; }
  .row .k { font: 800 11px/1 var(--sans); letter-spacing: .1em; text-transform: uppercase; color: var(--sub); }
  .row h3 { margin-top: 6px; }
  .row p { font: 400 15.5px/1.55 var(--serif); color: #444; margin: 6px 0 0; }
  .row .side { display: flex; flex-direction: column; align-items: flex-end; gap: 12px; }
  .row .side .go { font: 800 14px/1 var(--sans); }
  .legend { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; align-items: center; }
  .legend .sub { margin-right: 6px; }
  .panel { background: var(--ink); color: var(--bg); border-radius: 20px; padding: 36px; display: grid; grid-template-columns: 1.3fr 1fr; gap: 32px; align-items: center; }
  .panel h2 { color: var(--bg); }
  .panel p { font: 400 17px/1.6 var(--serif); color: #e7e0d3; margin: 12px 0 0; }
  .panel .btn { background: var(--bg); color: var(--ink); border-color: var(--bg); }
  .panel .btn.ghost { background: transparent; color: var(--bg); }
  .k-in { font: 800 12px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: #cfc6b6; }

  /* book club */
  .now { display: grid; grid-template-columns: 1fr 1.2fr; gap: 36px; align-items: center; margin-top: 32px; }
  .spine { aspect-ratio: 3 / 4; max-width: 340px; width: 100%; border-radius: 6px 16px 16px 6px; background: var(--book); color: #fff; padding: 34px 28px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: inset 10px 0 0 rgba(0,0,0,.18); }
  .spine .t { font: 400 clamp(26px, 3vw, 34px)/1.12 var(--serif); }
  .spine .a { font: 800 13px/1.4 var(--sans); letter-spacing: .08em; text-transform: uppercase; opacity: .9; }
  .spine .bb { font: 900 15px/1 var(--sans); opacity: .85; }
  .shelf { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 18px; margin-top: 28px; }
  .bk { text-decoration: none; display: flex; flex-direction: column; gap: 12px; }
  .bk .cv { aspect-ratio: 3 / 4; border-radius: 4px 12px 12px 4px; padding: 22px 18px; display: flex; flex-direction: column; justify-content: space-between; color: #fff; box-shadow: inset 8px 0 0 rgba(0,0,0,.18); transition: transform .15s ease; }
  .bk:hover .cv { transform: translateY(-3px) rotate(-.6deg); }
  .bk .cv .t { font: 400 22px/1.15 var(--serif); }
  .bk .cv .a { font: 800 11px/1.35 var(--sans); letter-spacing: .08em; text-transform: uppercase; opacity: .9; }
  .bk h3 { font-size: 18px; }
  .bk p { font: 400 14.5px/1.5 var(--serif); color: #444; margin: 0; }
  .steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 28px; }
  .step { background: var(--card); border: 1px solid var(--grid); border-radius: 16px; padding: 24px; }
  .step .n { font: 900 13px/1 var(--sans); letter-spacing: .1em; color: var(--bookInk); text-transform: uppercase; }
  .step h3 { margin-top: 10px; }
  .step p { font: 400 15.5px/1.55 var(--serif); color: #444; margin: 8px 0 0; }

  /* explore */
  .filters { margin-top: 28px; background: var(--card); border: 1px solid var(--grid); border-radius: 18px; padding: 20px; display: flex; flex-direction: column; gap: 14px; }
  .frow { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .frow .lab { font: 800 11px/1 var(--sans); letter-spacing: .12em; text-transform: uppercase; color: var(--sub); width: 64px; }
  .chip { min-height: 38px; padding: 0 14px; border-radius: 999px; border: 1.5px solid var(--grid); background: var(--bg); font: 700 14px/1 var(--sans); color: var(--ink); cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }
  .chip[aria-pressed="true"] { background: var(--ink); color: var(--bg); border-color: var(--ink); }
  .search { flex: 1; min-width: 220px; min-height: 44px; border-radius: 999px; border: 1.5px solid var(--grid); background: var(--bg); padding: 0 18px; font: 600 15px/1 var(--sans); color: var(--ink); }
  .count { font: 700 14px/1 var(--sans); color: var(--sub); margin-top: 22px; }
  .empty { margin-top: 24px; padding: 28px; border: 1px dashed var(--grid); border-radius: 16px; color: var(--sub); font: 400 16px/1.5 var(--serif); }
  .mapcta { display: grid; grid-template-columns: auto 1fr auto; gap: 20px; align-items: center; margin-top: 24px; padding: 22px 24px; border-radius: 18px; background: var(--card); border: 1px solid var(--grid); text-decoration: none; }
  .mapcta .ic { width: 52px; height: 52px; border-radius: 14px; background: var(--ink); color: var(--bg); display: grid; place-items: center; }
  .mapcta b { font: 900 17px/1.3 var(--sans); display: block; }
  .mapcta span { font: 400 15px/1.5 var(--serif); color: #444; }
  .mapcta span.btn { font: 800 15px/1 var(--sans); color: var(--bg); white-space: nowrap; }
  .numjump { margin: 14px 0 0; }
  .numjump a { font: 800 15px/1.4 var(--sans); color: var(--ink); text-decoration: none; border-bottom: 2px solid var(--see); padding: 8px 0 2px; }
  .about-hero h1 { font-size: clamp(34px, 4.6vw, 56px); }

  /* about */
  .about-hero { display: grid; grid-template-columns: 1.4fr 1fr; gap: 48px; align-items: end; }
  .badge { border: 1px solid var(--grid); background: var(--card); border-radius: 20px; padding: 26px; }
  .badge .row2 { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-bottom: 1px dashed var(--grid); font: 700 14px/1.4 var(--sans); }
  .badge .row2:last-child { border-bottom: 0; }
  .badge .row2 span:first-child { color: var(--sub); font-weight: 800; font-size: 11px; letter-spacing: .1em; text-transform: uppercase; padding-top: 2px; }
  .badge .row2 span:last-child { text-align: right; }
  .prose { max-width: 720px; }
  .prose p { font: 400 19px/1.7 var(--serif); color: #262626; margin: 0 0 20px; }
  .prose p.big { font-size: 24px; line-height: 1.5; color: var(--ink); }
  .beliefs { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-top: 28px; }
  .belief { background: var(--card); border: 1px solid var(--grid); border-radius: 16px; padding: 24px; }
  .belief .n { font: 900 28px/1 var(--sans); color: var(--grid); }
  .belief h3 { margin-top: 8px; }
  .belief p { font: 400 15.5px/1.55 var(--serif); color: #444; margin: 8px 0 0; }
  .ways { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 28px; }
  .way { text-decoration: none; background: var(--card); border: 1px solid var(--grid); border-radius: 16px; padding: 22px; display: flex; flex-direction: column; gap: 8px; transition: transform .15s ease; }
  .way:hover { transform: translateY(-2px); }
  .way b { font: 900 17px/1.2 var(--sans); }
  .way span { font: 400 15px/1.5 var(--serif); color: #444; }
  .rules { list-style: none; padding: 0; margin: 24px 0 0; display: flex; flex-direction: column; gap: 12px; max-width: 760px; }
  .rules li { font: 400 17px/1.55 var(--serif); padding-left: 30px; position: relative; }
  .rules li::before { content: '\u2713'; position: absolute; left: 0; top: 0; font: 900 16px/1.6 var(--sans); color: var(--see); }
  .sig { font: italic 400 22px/1.4 var(--serif); margin-top: 8px; }

  @media (max-width: 900px) {
    .row { grid-template-columns: 96px 1fr; gap: 14px; }
    .row .im { width: 96px; }
    .row .side { grid-column: 1 / -1; flex-direction: row; justify-content: space-between; align-items: center; }
    .panel, .now, .about-hero { grid-template-columns: 1fr; }
    .steps, .beliefs, .ways { grid-template-columns: 1fr; }
    .mapcta { grid-template-columns: auto 1fr; }
    .mapcta .btn { grid-column: 1 / -1; justify-self: start; }
    .spine { max-width: 260px; }
    section { padding: 48px 0; }
    .frow .lab { width: 100%; }
  }
  @media (prefers-reduced-motion: reduce) { *, *::after { animation: none !important; transition: none !important; } }
  `;

  const MAP_ICON = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="17" r="2.5"/><circle cx="19" cy="7" r="2.5"/><path d="M7.5 17H12a3 3 0 0 0 3-3v-4a3 3 0 0 1 3-3"/></svg>';

  class BBPage extends HTMLElement {
    static get observedAttributes() { return ['posts']; }
    constructor() { super(); this.root = this.attachShadow({ mode: 'open' }); this.state = {}; }
    connectedCallback() {
      if (this._init) return; this._init = true;
      const id = 'bb-map-fonts';
      if (!document.getElementById(id)) {
        const l = document.createElement('link'); l.id = id; l.rel = 'stylesheet';
        l.href = 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;1,400&family=Nunito:wght@600;700;800;900&display=swap';
        document.head.appendChild(l);
      }
      this.root.innerHTML = `<style>${CSS}</style><div id="app"></div>`;
      this.app = this.root.getElementById('app');
      this.paint();
    }
    attributeChangedCallback() { if (this._init) this.paint(); }
    get posts() {
      let list = null;
      try { const a = this.getAttribute('posts'); if (a) list = JSON.parse(a); } catch (e) { list = null; }
      if (!Array.isArray(list) || !list.length) list = SNAPSHOT;
      return list.map(normPost).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    }
    bySlug(slug) { return this.posts.find((p) => p.slug === slug); }
    paint() {
      this.app.innerHTML = this.html();
      this.root.querySelectorAll('[data-act="subscribe"]').forEach((b) => b.addEventListener('click', () => {
        this.dispatchEvent(new CustomEvent('bb-subscribe', { bubbles: true, composed: true }));
        if (!this.hasAttribute('data-subscribe-wired')) window.open(SITE + '/', '_top');
      }));
      if (this.bind) this.bind();
    }
    card(p, { type } = {}) {
      const tx = TAX[p.slug] || [];
      const t = type || tx[0] || (p.cats.includes('book') ? 'Book' : p.cats.some((c) => ['income', 'proposals', 'policy', 'corruption'].includes(c)) ? 'Policy' : 'Lens');
      return `<a class="card" href="${esc(p.url)}" target="_top">
        <div class="im" style="background-image:url('${esc(imgUrl(p.img))}')" role="img" aria-label=""></div>
        <div class="bd">
          <div class="meta"><span class="dot d-${t}"></span>${esc(t)}${tx[1] ? ` \u00b7 ${esc(tx[1])}` : ''}</div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(short(p.excerpt))}</p>
          <div class="foot"><span>${esc(fmtMonth(p.date))}${p.min ? ` \u00b7 ${p.min} min` : ''}</span><span class="go">Read \u2192</span></div>
        </div></a>`;
    }
    subscribePanel(title, text) {
      return `<section><div class="wrap"><div class="panel">
        <div><div class="k-in">Stay empirical</div><h2 style="margin-top:12px">${title}</h2><p>${text}</p></div>
        <div class="btns" style="margin-top:0;justify-content:flex-start"><button class="btn" data-act="subscribe">Subscribe</button><a class="btn ghost" href="${MAP}" target="_top">See the map</a></div>
      </div></div></section>`;
    }
  }

  // ---------------- POLICY ----------------
  const SERIES = [
    { k: 'Income policy', h: 'Making people more money without taking yours.', items: [
      ['the-myth-of-american-inequality', 'The foundation', 'start', 'Start here', 'cliffs'],
      ['occupational-licensing', 'Income policy #1', 'traction', 'Gaining traction', 'licensing'],
      ['welfare-payments', 'Income policy #2', 'proposed', 'Proposed', 'cliffs'],
      ['school-choice', 'Income policy #3', 'debated', 'Debated', 'schools'],
    ] },
    { k: 'Opportunity policy', h: 'Let\u2019s revive the American Dream: an equal shot for everyone.', items: [
      ['i-ve-babysat-more-kids-than-maryland-allows', 'Opportunity policy #1', 'debated', 'Debated', 'licensing'],
    ] },
    { k: 'Corruption policy', h: 'We need to change how politics is played.', items: [
      ['end-the-fed', 'Corruption policy #1', 'radical', 'Radical', 'money'],
      ['a-blind-politician-is-a-moral-politician', 'Corruption policy #2', 'proposed', 'Proposed', 'trusts'],
    ] },
  ];
  class BBPolicy extends BBPage {
    html() {
      const shown = new Set();
      const series = SERIES.map((s) => `
        <div class="series">
          <div class="shead"><div><div class="k">${s.k} \u00b7 Proposal series</div><h2>${s.h}</h2></div></div>
          <div class="rows">${s.items.map(([slug, label, st, stLabel, rd]) => {
            const p = this.bySlug(slug); if (!p) return ''; shown.add(slug);
            return `<div class="row">
              <a href="${esc(p.url)}" target="_top" class="im" style="background-image:url('${esc(imgUrl(p.img, 300, 225))}')" aria-label="${esc(p.title)}"></a>
              <div><div class="k">${esc(label)}</div><h3><a href="${esc(p.url)}" target="_top" style="text-decoration:none">${esc(p.title)}</a></h3><p>${esc(short(p.excerpt, 170))}</p>
                <div style="margin-top:10px"><a class="roadlink" href="${road(rd)}" target="_top">On the map: ${esc(ROAD_NAME[rd])} \u2192</a></div></div>
              <div class="side"><span class="status st-${st}">${stLabel}</span><a class="go" href="${esc(p.url)}" target="_top">Read \u2192</a></div>
            </div>`;
          }).join('')}</div>
        </div>`).join('');
      const more = this.posts.filter((p) => !shown.has(p.slug) && (TAX[p.slug] ? TAX[p.slug][0] === 'Policy' : p.cats.some((c) => ['proposals', 'policy', 'income', 'corruption'].includes(c))));
      return `
      <section class="first"><div class="wrap">
        <p class="eyebrow"><i style="background:var(--fix)"></i>Fix it \u00b7 Policy</p>
        <h1>Ways to fix it.</h1>
        <p class="lede">Every proposal here starts with a number that's wrong and ends with a change that would make it less wrong. Each one wears its status, so you know how far it is from real.</p>
        <blockquote class="quote">\u201cPolicy is a living, evolving thing, not just something from the past. We can make changes.\u201d<b>\u2014 Congresswoman Barbara Jordan</b></blockquote>
        <div class="legend"><span class="sub">Status:</span><span class="status st-start">Start here</span><span class="status st-traction">Gaining traction</span><span class="status st-proposed">Proposed</span><span class="status st-debated">Debated</span><span class="status st-radical">Radical</span></div>
        ${series}
        ${more.length ? `<div class="series"><div class="shead"><div><div class="k">More on the table</div><h2>Budgets, trade and the role of government.</h2></div></div><div class="grid">${more.map((p) => this.card(p, { type: 'Policy' })).join('')}</div></div>` : ''}
        <a class="mapcta" href="${MAP}#roads" target="_top"><span class="ic">${MAP_ICON}</span><span><b>See all ten roads on the map</b><span>Every proposal, tied to a live number, the evidence and the honest trade-off.</span></span><span class="btn">Open the map</span></a>
      </div></section>
      ${this.subscribePanel('New proposals, in your inbox.', 'One topic a week: the chart, the story, and the fix. Free.')}`;
    }
  }

  // ---------------- BOOK CLUB ----------------
  const BK_COLORS = ['#6366f1', '#1a1a1a', '#4f46e5', '#3730a3', '#312e81'];
  class BBBookClub extends BBPage {
    html() {
      const books = this.posts.filter((p) => BOOKS[p.slug] || p.cats.includes('book'));
      const now = books[0];
      const nb = now && (BOOKS[now.slug] || { book: now.title, author: '' });
      return `
      <section class="first"><div class="wrap">
        <p class="eyebrow"><i style="background:var(--book)"></i>Book club</p>
        <h1>Big ideas from big books.</h1>
        <p class="lede">I read the books everyone cites and nobody finishes, check them against the data, and say what I'd do about it.</p>
        <blockquote class="quote">\u201cThe more that you read, the more things you will know. The more that you learn, the more places you'll go.\u201d<b>\u2014 Dr. Seuss</b></blockquote>
        ${now ? `<div class="now">
          <div class="spine" aria-hidden="true"><div class="t">${esc(nb.book)}</div><div><div class="a">${esc(nb.author)}</div><div class="bb" style="margin-top:14px">better&amp;bad book club</div></div></div>
          <div><p class="eyebrow" style="margin-bottom:10px"><i style="background:var(--book)"></i>Now reading</p>
            <h2>${esc(now.title)}</h2><p class="lede" style="margin-top:12px">${esc(now.excerpt)}</p>
            <div class="btns"><a class="btn" href="${esc(now.url)}" target="_top">Read the take \u2192</a><button class="btn ghost" data-act="subscribe">Get the next book</button></div></div>
        </div>` : ''}
      </div></section>
      <section><div class="wrap">
        <p class="eyebrow"><i style="background:var(--book)"></i>The shelf</p>
        <h2>Every book we've read</h2>
        <div class="shelf">${books.map((p, i) => { const b = BOOKS[p.slug] || { book: p.title, author: '' }; const rd = (TAX[p.slug] || [])[3]; return `<div class="bk">
          <a href="${esc(p.url)}" target="_top" class="cv" style="background:${BK_COLORS[i % BK_COLORS.length]};text-decoration:none" aria-label="${esc(b.book)}"><span class="t">${esc(b.book)}</span><span class="a">${esc(b.author)}</span></a>
          <a href="${esc(p.url)}" target="_top" style="text-decoration:none"><h3>${esc(p.title)}</h3></a><p>${esc(short(p.excerpt, 120))}</p>
          ${rd ? `<a class="roadlink" href="${road(rd)}" target="_top" style="border-color:var(--book)">On the map: ${esc(ROAD_NAME[rd])} \u2192</a>` : ''}</div>`; }).join('')}</div>
      </div></section>
      <section><div class="wrap">
        <p class="eyebrow"><i style="background:var(--book)"></i>How every book gets read</p>
        <h2>Three questions, every time</h2>
        <div class="steps">
          <div class="step"><div class="n">1 \u00b7 The big idea</div><h3>What's the contribution?</h3><p>The one idea worth your time, in plain English.</p></div>
          <div class="step"><div class="n">2 \u00b7 Checked against the data</div><h3>Does it hold up?</h3><p>What the numbers back up, and where they don't.</p></div>
          <div class="step"><div class="n">3 \u00b7 What we'd do about it</div><h3>So what?</h3><p>The policy idea the book points to, with the trade-offs.</p></div>
        </div>
      </div></section>
      ${this.subscribePanel('What should we read next?', 'Subscribe, then reply to any email with a book that changed how you see the world. If it gets picked, you hear first.')}`;
    }
  }

  // ---------------- EXPLORE ----------------
  class BBExplore extends BBPage {
    constructor() { super(); this.state = { type: 'All', topic: 'All', region: 'All', q: '' }; }
    items() {
      return this.posts.map((p) => {
        const tx = TAX[p.slug] || [p.cats.includes('book') ? 'Book' : p.cats.some((c) => ['income', 'proposals', 'policy', 'corruption'].includes(c)) ? 'Policy' : 'Lens', 'Other', 'United States'];
        return { p, type: tx[0], topic: tx[1], region: tx[2] };
      });
    }
    html() {
      const all = this.items();
      const topics = ['All', ...[...new Set(all.map((x) => x.topic))].sort()];
      const chips = (key, vals) => vals.map((v) => `<button class="chip" data-k="${key}" data-v="${esc(v)}" aria-pressed="${this.state[key] === v}">${key === 'type' && v !== 'All' ? `<span class="dot d-${v}"></span>` : ''}${esc(v === 'Lens' ? 'Lenses' : v === 'Policy' ? 'Policies' : v === 'Book' ? 'Books' : v)}</button>`).join('');
      return `
      <section class="first"><div class="wrap">
        <p class="eyebrow"><i style="background:var(--ink)"></i>Explore</p>
        <h1>Ways to see it. Ways to fix it.</h1>
        <p class="lede">The whole library in one place. Lenses show you the world, policies argue for a better one, and books are where the big ideas come from.</p>
        <a class="mapcta" href="${MAP}" target="_top"><span class="ic">${MAP_ICON}</span><span><b>New here? Start with the map.</b><span>Ten roads to better, each tied to a live number, the evidence and the honest trade-off.</span></span><span class="btn">Open the map</span></a>
        <p class="numjump"><a href="#numbers" data-numjump>Or jump to the live numbers: 17 that update every weekday \u2193</a></p>
        <div class="filters" role="search">
          <div class="frow"><span class="lab">Type</span>${chips('type', ['All', 'Lens', 'Policy', 'Book'])}</div>
          <div class="frow"><span class="lab">Topic</span>${chips('topic', topics)}</div>
          <div class="frow"><span class="lab">Region</span>${chips('region', ['All', 'United States', 'Global'])}</div>
          <div class="frow"><span class="lab">Search</span><input class="search" type="search" placeholder="Try \u201cpoverty\u201d, \u201cFed\u201d, \u201clicensing\u201d\u2026" value="${esc(this.state.q)}" aria-label="Search the library"></div>
        </div>
        <div class="count" id="count"></div>
        <div class="grid" id="results"></div>
      </div></section>
      ${this.subscribePanel('Get the next one first.', 'One topic a week: the chart, the story, and the fix. Free.')}`;
    }
    bind() {
      this.root.querySelectorAll('[data-numjump]').forEach((a) => a.addEventListener('click', (e) => {
        const el = document.querySelector('bb-numbers'); if (!el) return;
        e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }));
      this.root.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
        this.state[b.dataset.k] = b.dataset.v;
        this.root.querySelectorAll(`.chip[data-k="${b.dataset.k}"]`).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        this.filter();
      }));
      const s = this.root.querySelector('.search');
      s.addEventListener('input', () => { this.state.q = s.value; this.filter(); });
      this.filter();
    }
    filter() {
      const q = this.state.q.trim().toLowerCase();
      const res = this.items().filter((x) => (this.state.type === 'All' || x.type === this.state.type) && (this.state.topic === 'All' || x.topic === this.state.topic) && (this.state.region === 'All' || x.region === this.state.region) && (!q || (x.p.title + ' ' + x.p.excerpt + ' ' + x.topic).toLowerCase().includes(q)));
      const total = this.posts.length;
      this.root.getElementById('count').textContent = `${res.length} of ${total} entries`;
      this.root.getElementById('results').outerHTML = res.length ? `<div class="grid" id="results">${res.map((x) => this.card(x.p, { type: x.type })).join('')}</div>` : `<div class="empty" id="results">Nothing matches that yet. Try fewer filters, or tell me on <a href="https://www.instagram.com/better_and_bad/" target="_blank" rel="noopener">Instagram</a> what you were looking for.</div>`;
    }
  }

  // ---------------- LENSES (under See the World) ----------------
  class BBLenses extends BBPage {
    html() {
      const lenses = this.posts.filter((p) => (TAX[p.slug] ? TAX[p.slug][0] === 'Lens' : p.cats.includes('world')));
      return `
      <section class="first"><div class="wrap">
        <p class="eyebrow"><i style="background:var(--see)"></i>See it \u00b7 The stories behind the data</p>
        <h2>Pick a lens, then read why it matters</h2>
        <p class="lede" style="margin-top:12px">Every chart above has a story behind it. These are the ones I've written up, newest first.</p>
        <div class="grid">${lenses.map((p) => this.card(p, { type: 'Lens' })).join('')}</div>
        <a class="mapcta" href="${MAP}" target="_top"><span class="ic">${MAP_ICON}</span><span><b>Now fix it.</b><span>The map turns what you just saw into ten roads to somewhere better.</span></span><span class="btn">Open the map</span></a>
      </div></section>`;
    }
  }

  // ---------------- ABOUT ----------------
  class BBAbout extends BBPage {
    html() {
      return `
      <section class="first"><div class="wrap">
        <div class="about-hero">
          <div>
            <p class="eyebrow"><i style="background:var(--book)"></i>About</p>
            <h1>We mapped the genome. We still can't figure out how to live with each other.</h1>
            <p class="lede">I'm Jack. better&amp;bad is my attempt to fix that one chart at a time: show you the world as it actually is, then argue for the ideas that would make it better.</p>
          </div>
          <div class="badge" aria-label="Quick facts">
            <div class="row2"><span>Who</span><span>Jack</span></div>
            <div class="row2"><span>Where</span><span>Denver, Colorado</span></div>
            <div class="row2"><span>Trained in</span><span>Economics (M.S., Boston College)</span></div>
            <div class="row2"><span>Tools</span><span>R, public data, open code</span></div>
            <div class="row2"><span>Motto</span><span>Stay empirical.</span></div>
          </div>
        </div>
      </div></section>
      <section><div class="wrap"><div class="prose">
        <p class="big">We've conquered the known world, mapped our genome, and even watched the White Sox win the World Series. But we still haven't figured out how to live with each other.</p>
        <p>That question has occupied our greatest minds for a long time. It was a big part of why America got founded. Somewhere along the way, we lost the plot. Now, in the easiest time ever to be alive, a lot of us have checked out of the game. \u201cWe\u201d became \u201cthem.\u201d</p>
        <p>To get my own spark back, I went back to school for economics. The goal was to become a source of information, not another act in the circus.</p>
        <p>What I found surprised me. <b>Our world is better than I thought. And still bad.</b> Even more surprising: a lot of our biggest problems already have solutions. What's missing usually isn't the idea. It's the political will.</p>
        <p>So that's what this is. better&amp;bad is my attempt to embarrass myself on the internet, advocate for data-driven solutions, and reclaim the project that was once America.</p>
      </div></div></section>
      <section><div class="wrap">
        <p class="eyebrow"><i style="background:var(--fix)"></i>What I believe</p>
        <h2>Five things I'm willing to be wrong about</h2>
        <div class="beliefs">
          <div class="belief"><div class="n">01</div><h3>Progress is real.</h3><p>Look at the whole curve before you panic about the last point. Hans Rosling taught me that, and the data keeps proving him right.</p></div>
          <div class="belief"><div class="n">02</div><h3>\u201cStill bad\u201d isn't an insult.</h3><p>It's a to-do list. Saying the world got better isn't saying it's good enough.</p></div>
          <div class="belief"><div class="n">03</div><h3>Rules beat good intentions.</h3><p>A lot of what holds people back isn't villains. It's licenses, cliffs and incentives nobody meant to build. Those can be fixed.</p></div>
          <div class="belief"><div class="n">04</div><h3>Opinions are fine. Unsourced ones aren't.</h3><p>I'll tell you what I think. I'll also show you the number it rests on, so you can disagree with the number instead of with me.</p></div>
          <div class="belief"><div class="n">05</div><h3>Changing your mind is the point.</h3><p>When the data moves, I move. If I got something wrong, I'll say so in public.</p></div>
        </div>
      </div></section>
      <section><div class="wrap">
        <p class="eyebrow"><i style="background:var(--see)"></i>How to use this site</p>
        <h2>Four doors in</h2>
        <div class="ways">
          <a class="way" href="${MAP}" target="_top"><b>The Map</b><span>Where we are, live, and ten roads to better.</span></a>
          <a class="way" href="${SITE}/see-the-world" target="_top"><b>See the World</b><span>Pick a lens and explore the data yourself.</span></a>
          <a class="way" href="${SITE}/policy-proposals" target="_top"><b>Policy</b><span>The fixes, with their status and trade-offs.</span></a>
          <a class="way" href="${SITE}/book-club" target="_top"><b>Book Club</b><span>Big ideas from big books, checked against data.</span></a>
        </div>
      </div></section>
      <section><div class="wrap">
        <p class="eyebrow"><i style="background:var(--book)"></i>House rules</p>
        <h2>How I keep myself honest</h2>
        <ul class="rules">
          <li>Every number has a source and a date you can click.</li>
          <li>Every chart says what it doesn't show.</li>
          <li>All my code is open source on <a href="https://github.com/better-and-bad" target="_blank" rel="noopener">GitHub</a>, so you can copy it, poke it and question it.</li>
          <li>The live numbers update on their own. I don't get to pick the good days.</li>
          <li>Corrections happen in public.</li>
        </ul>
      </div></section>
      <section><div class="wrap"><div class="panel">
        <div><div class="k-in">I can't do this alone</div><h2 style="margin-top:12px">The world's quite literally at your fingertips. How would you look at it?</h2>
          <p>This takes active participation. Subscribe, send me the chart that changed your mind, or tell me where I'm wrong.</p>
          <p class="sig">\u2014 Jack</p></div>
        <div class="btns" style="margin-top:0;justify-content:flex-start;flex-direction:column;align-items:flex-start">
          <button class="btn" data-act="subscribe">Subscribe</button>
          <a class="btn ghost" href="https://www.instagram.com/better_and_bad/" target="_blank" rel="noopener">Instagram</a>
          <a class="btn ghost" href="https://github.com/better-and-bad" target="_blank" rel="noopener">GitHub</a>
        </div>
      </div></div></section>`;
    }
  }

  const defs = { 'bb-policy': BBPolicy, 'bb-book-club': BBBookClub, 'bb-explore': BBExplore, 'bb-lenses': BBLenses, 'bb-about': BBAbout };
  Object.entries(defs).forEach(([tag, cls]) => { if (!customElements.get(tag)) customElements.define(tag, cls); });
})();
