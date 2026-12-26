/*
 * better&bad \u2014 The Better Map
 * A Wix custom element (<better-map>) that maps a better political economy:
 *   1. Where we are   \u2014 live numbers from ticker.json (rebuilt every weekday by the GitHub Action in this repo)
 *   2. How far we've come \u2014 live World Bank series, drawn as a chart
 *   3. The roads to better \u2014 ten policy ideas, each tied to a live or sourced number
 *   4. Your move \u2014 share, contact reps, subscribe
 *
 * Data refreshes on every page load. If a source is down, the last snapshot baked into this file is shown
 * and labeled as such, so the page never goes blank.
 *
 * Velo hook: the Subscribe button dispatches a "bb-subscribe" event on the element.
 * Page code opens the Newsletter lightbox:  $w('#betterMap').on('bb-subscribe', () => openLightbox('Newsletter'))
 *
 * Build: python3 wix/map/build.py  ->  wix/map/better-map.js (this file + inlined data snapshot)
 */
(() => {
  const TICKER_URL = 'https://raw.githubusercontent.com/better-and-bad/ticker/main/ticker.json';
  const WB = (ind) => `https://api.worldbank.org/v2/country/WLD/indicator/${ind}?format=json&per_page=200&date=1960:2035`;
  const SITE = 'https://www.betterandbad.com';
  const PAGE_URL = SITE + '/';

  const TICKER_SNAPSHOT = {"generated_at":"2026-12-03T16:40:52Z","indicators":[{"id":"unemployment","label":"Unemployment rate","group":"economy","value":4.1,"display":"4.1%","secondary":null,"change":-0.1,"change_display":"-0.1 pts","change_label":"vs. last month","tag":"better","as_of_label":"Oct 2026","status":"ok","source":"BLS via FRED","source_url":"https://fred.stlouisfed.org/series/UNRATE","note":"Doesn't count people who gave up looking for work."},{"id":"prime_age_epop","label":"Prime-age (25-54) adults working","group":"economy","value":80.7,"display":"80.7%","secondary":null,"change":0,"change_display":"0.0 pts","change_label":"vs. a year ago","tag":"neutral","as_of_label":"Oct 2026","status":"ok","source":"BLS via FRED","source_url":"https://fred.stlouisfed.org/series/LNS12300060","note":"Says nothing about pay or hours, just whether people have a job."},{"id":"payrolls","label":"Jobs in the US","group":"economy","value":159293,"display":"159.3M","secondary":null,"change":165,"change_display":"+165k","change_label":"added last month","tag":"better","as_of_label":"Oct 2026","status":"ok","source":"BLS via FRED","source_url":"https://fred.stlouisfed.org/series/PAYEMS","note":"First prints get revised, sometimes by a lot."},{"id":"participation","label":"Labor force participation","group":"economy","value":61.9,"display":"61.9%","secondary":null,"change":-0.6,"change_display":"-0.6 pts","change_label":"vs. a year ago","tag":"bad","as_of_label":"Oct 2026","status":"ok","source":"BLS via FRED","source_url":"https://fred.stlouisfed.org/series/CIVPART","note":"Falls as boomers retire, even when the job market is strong."},{"id":"real_wages","label":"Median full-time pay","group":"economy","value":64428,"display":"$64.4k","secondary":null,"change":-1.372,"change_display":"-1.4%","change_label":"after inflation, vs. a year ago","tag":"bad","as_of_label":"Q3 2026","status":"ok","source":"BLS via FRED (deflated with chained CPI)","source_url":"https://fred.stlouisfed.org/series/LES1252881500Q","note":"Full-time wage and salary workers only; leaves out benefits and part-timers."},{"id":"cpi","label":"Inflation (CPI)","group":"economy","value":4.081,"display":"4.1%","secondary":null,"change":0.057,"change_display":"+0.1 pts","change_label":"vs. last month's rate","tag":"bad","as_of_label":"Oct 2026","status":"ok","source":"BLS via FRED","source_url":"https://fred.stlouisfed.org/series/CPIAUCSL","note":"Year-over-year change in prices. An average; your basket may differ."},{"id":"shelter","label":"Rent & housing costs (CPI shelter)","group":"economy","value":3.538,"display":"3.5%","secondary":null,"change":0.1,"change_display":"+0.1 pts","change_label":"vs. last month's rate","tag":"bad","as_of_label":"Oct 2026","status":"ok","source":"BLS via FRED","source_url":"https://fred.stlouisfed.org/series/CUSR0000SAH1","note":"Lags market rents by about a year because existing leases reset slowly."},{"id":"mortgage","label":"30-year mortgage rate","group":"economy","value":7.21,"display":"7.21%","secondary":null,"change":0.95,"change_display":"+0.95 pts","change_label":"vs. a year ago","tag":"bad","as_of_label":"Nov 25, 2026","status":"ok","source":"Freddie Mac via FRED","source_url":"https://fred.stlouisfed.org/series/MORTGAGE30US","note":"Rate on new loans; most owners are locked into older, lower rates."},{"id":"real_gdp","label":"Economic growth (real GDP)","group":"economy","value":4.282,"display":"+4.3%","secondary":null,"change":2.062,"change_display":"+2.1 pts","change_label":"vs. last quarter's pace","tag":"better","as_of_label":"Q3 2026","status":"ok","source":"BEA via FRED","source_url":"https://fred.stlouisfed.org/series/GDPC1","note":"Annualized pace. Measures output, not who gets it."},{"id":"fed_funds","label":"Fed interest rate target","group":"economy","value":4,"display":"3.75-4.00%","secondary":null,"change":0,"change_display":"0.00 pts","change_label":"vs. a year ago","tag":"neutral","as_of_label":"Dec 3, 2026","status":"ok","source":"Federal Reserve via FRED","source_url":"https://fred.stlouisfed.org/series/DFEDTARU","note":"Neither good nor bad on its own; depends on inflation and jobs."},{"id":"m2","label":"Money supply (M2)","group":"economy","value":23532.8,"display":"$23.5T","secondary":null,"change":5.893,"change_display":"+5.9%","change_label":"vs. a year ago","tag":"neutral","as_of_label":"Oct 2026","status":"ok","source":"Federal Reserve via FRED","source_url":"https://fred.stlouisfed.org/series/M2SL","note":"Its link to inflation is loose outside of big shocks."},{"id":"oil","label":"Oil (Brent, per barrel)","group":"economy","value":98.28,"display":"$98","secondary":null,"change":-18.202,"change_display":"-18.2%","change_label":"vs. 30 days ago","tag":"neutral","as_of_label":"Dec 1, 2026","status":"ok","source":"EIA via FRED","source_url":"https://fred.stlouisfed.org/series/DCOILBRENTEU","note":"Cheap oil helps drivers and hurts producers."},{"id":"sentiment","label":"Consumer sentiment","group":"economy","value":48,"display":"48.0","secondary":null,"change":-5.6,"change_display":"-5.6 pts","change_label":"vs. a year ago","tag":"bad","as_of_label":"Oct 2026","status":"ok","source":"University of Michigan via FRED","source_url":"https://fred.stlouisfed.org/series/UMCSENT","note":"How people feel, which often splits from how the data look."},{"id":"overdose_deaths","label":"Overdose deaths (past 12 months)","group":"social","value":65724,"display":"65,700","secondary":null,"change":-11.328,"change_display":"-11.3%","change_label":"vs. a year earlier","tag":"better","as_of_label":"Jun 2026","status":"ok","source":"CDC NCHS provisional counts","source_url":"https://www.cdc.gov/nchs/nvss/vsrr/drug-overdose-data.htm","note":"Provisional, adjusted for reporting delays; recent months get revised."},{"id":"extreme_poverty","label":"World in extreme poverty","group":"social","value":10.1,"display":"10.1%","secondary":"822M people still","change":-4.4,"change_display":"-4.4 pts","change_label":"in 10 years","tag":"better","as_of_label":"2024","status":"ok","source":"World Bank (international poverty line)","source_url":"https://data.worldbank.org/indicator/SI.POV.DDAY","note":"Survey-based estimates; the line itself is extremely low."},{"id":"child_mortality","label":"Kids who die before age 5 (world)","group":"social","value":37.4,"display":"37.4 per 1,000","secondary":null,"change":-14.806,"change_display":"-14.8%","change_label":"in 10 years","tag":"better","as_of_label":"2024","status":"ok","source":"UN IGME via World Bank","source_url":"https://data.worldbank.org/indicator/SH.DYN.MORT","note":"A global average; rates are many times higher in the poorest countries."},{"id":"us_life_expectancy","label":"US life expectancy","group":"social","value":78.89,"display":"78.9 yrs","secondary":null,"change":0.049,"change_display":"0.0 yrs","change_label":"in 10 years","tag":"neutral","as_of_label":"2024","status":"ok","source":"World Bank (from CDC/UN data)","source_url":"https://data.worldbank.org/indicator/SP.DYN.LE00.IN?locations=US","note":"Lifespan at birth; hides big gaps by income and region."}]};

  // World Bank snapshots (pulled Dec 3, 2026). Used only if the live API call fails.
  const unpack = (s) => s.split(',').map((p) => { const [y, v] = p.split('='); return [+y, +v]; });
  const SERIES = {
    poverty: {
      ind: 'SI.POV.DDAY',
      tab: 'Extreme poverty',
      unit: '%',
      dir: 'down',
      label: 'Share of the world living on less than $3 a day',
      note: "Survey-based estimates, adjusted for prices (2021 PPP). The $3 line is brutally low; most people above it are still poor by any rich-country standard.",
      snap: unpack('1981=47.1,1984=45.5,1987=43.3,1990=43.4,1993=42.1,1996=38.1,1999=37.3,2002=33.7,2005=28.3,2008=24.1,2010=21,2012=17.8,2014=14.5,2016=12.6,2018=11.1,2020=11.4,2021=11.3,2022=10.9,2023=10.5,2024=10.1'),
    },
    child: {
      ind: 'SH.DYN.MORT',
      tab: 'Child deaths',
      unit: ' per 1,000',
      dir: 'down',
      label: 'Children who die before age 5, per 1,000 born',
      note: 'A global average. In the poorest countries the rate is still many times higher.',
      snap: unpack('1990=93.5,1993=91.1,1996=86.4,1999=79.4,2002=71.3,2005=62.3,2008=54.7,2010=50.6,2012=46.7,2014=43.9,2016=41.7,2018=40,2020=39.2,2021=39.6,2022=40,2023=38.3,2024=37.4'),
    },
    life: {
      ind: 'SP.DYN.LE00.IN',
      tab: 'Life expectancy',
      unit: ' yrs',
      axis: 'Years',
      dir: 'up',
      label: 'How long a baby born that year can expect to live (world)',
      note: 'An average at birth. It hides big gaps between and within countries, and the COVID dip in 2020\u201321.',
      snap: unpack('1960=50.9,1965=55.9,1970=57.9,1975=60.1,1980=62.2,1985=63.7,1990=65.1,1995=66.2,2000=67.7,2005=69.1,2010=70.7,2015=72,2019=72.9,2020=72.2,2021=71.2,2022=73,2023=73.3,2024=73.5'),
    },
  };

  // How the 17 ticker numbers are grouped on the dashboard
  const THEMES = [
    { name: 'Jobs & pay', ids: ['unemployment', 'prime_age_epop', 'payrolls', 'participation', 'real_wages'] },
    { name: 'Prices & money', ids: ['cpi', 'shelter', 'mortgage', 'fed_funds', 'm2', 'oil'] },
    { name: 'Growth & mood', ids: ['real_gdp', 'sentiment'] },
    { name: 'Life & the world', ids: ['extreme_poverty', 'child_mortality', 'us_life_expectancy', 'overdose_deaths'] },
  ];

  // ---------- The roads to better ----------
  // live: ticker id whose number frames the problem. stat: a sourced, fixed number.
  const REGIONS = [
    { id: 'work', name: 'Work & income', blurb: 'Make it easy to work, worth it to earn more, and possible to learn.' },
    { id: 'build', name: 'Homes & energy', blurb: 'Build the stuff a good life runs on.' },
    { id: 'gov', name: 'Money & government', blurb: 'Keep the people with the printing press honest.' },
    { id: 'life', name: 'Life & the world', blurb: 'Fewer early deaths. Less poverty. Everywhere.' },
  ];

  const ROADS = [
    {
      id: 'licensing', region: 'work', short: 'Let people work',
      title: 'Let people work',
      road: 'License what can kill you. Certify the rest. Honor licenses across state lines.',
      live: 'participation',
      context: 'Not a measure of licensing itself: the share of adults working or looking for work, which licensing rules can hold down.',
      stat: { big: '21.6%', text: 'of employed Americans hold a government license to do their job', src: 'BLS, 2024', url: 'https://www.bls.gov/cps/cpsaat49.htm' },
      evidence: [
        { t: 'About 1 in 5 workers needs the government\u2019s permission to work. Many of those rules guard against real danger. Plenty guard incumbents from competition.', src: 'BLS CPS, 2024', url: 'https://www.bls.gov/cps/cpsaat49.htm' },
        { t: 'The Institute for Justice grades every state on how hard it makes lower-income jobs to enter.', src: 'IJ, License to Work (2022)', url: 'https://ij.org/report/license-to-work-3/' },
        { t: 'Arizona became the first state to recognize out-of-state licenses across the board in 2019. Many states have since followed.', src: 'Arizona HB 2569', url: 'https://www.azleg.gov/legtext/54leg/1R/laws/0055.htm' },
      ],
      tradeoff: 'Some licenses save lives: surgeons, electricians, pilots. The fight isn\u2019t over them. It\u2019s over hair braiders, florists and interior designers.',
      move: { t: 'Look up your state\u2019s grade, then email your state legislator about it.', label: 'See your state\u2019s grade', url: 'https://ij.org/report/license-to-work-3/' },
      post: { t: 'Income Policy #1: Occupational Licensing', url: SITE + '/post/occupational-licensing' },
      more: { t: 'I\u2019ve Babysat More Kids Than Maryland Allows', url: SITE + '/post/i-ve-babysat-more-kids-than-maryland-allows' },
    },
    {
      id: 'cliffs', region: 'work', short: 'Welfare as a path to work',
      title: 'Make welfare a path back to work',
      road: 'Aim aid at low-income families who are looking for work or getting trained, and phase it out slowly so a raise never leaves a family worse off.',
      live: 'real_wages',
      context: 'Not a measure of benefit cliffs: what a typical full-time paycheck buys. Cliffs decide how much of a raise a family gets to keep.',
      stat: { big: '$1 for $1', text: 'On a benefits \u201cplateau,\u201d each extra dollar earned costs a dollar in aid', src: 'Federal Reserve', url: 'https://fedcommunities.org/the-benefits-cliff-explained/' },
      evidence: [
        { t: 'The Atlanta Fed finds families earning up to about $60,000 a year can hit a benefits cliff when their income goes up.', src: 'Fed Communities, 2023', url: 'https://fedcommunities.org/the-benefits-cliff-explained/' },
        { t: 'Most programs were each built for one purpose. Stacked together, they can tax a raise at 100% or more.', src: 'Atlanta Fed', url: 'https://www.atlantafed.org/what-we-study/workforce-development/advancing-careers-for-low-income-families/what-are-benefits-cliffs' },
      ],
      tradeoff: 'A gentler ramp costs more money and reaches more households. Someone pays for the slope.',
      move: { t: 'See how a raise changes a family\u2019s budget in the Atlanta Fed\u2019s cliff tools, then share what you find.', label: 'Explore benefits cliffs', url: 'https://www.atlantafed.org/what-we-study/workforce-development/advancing-careers-for-low-income-families/what-are-benefits-cliffs' },
      post: { t: 'Income Policy #2: Welfare Payments', url: SITE + '/post/welfare-payments' },
    },
    {
      id: 'schools', region: 'work', short: 'Let the dollar follow the kid',
      title: 'Let the dollar follow the kid',
      road: 'Fund students, not buildings: charters, open enrollment and education savings accounts.',
      stat: { big: '+16 days', mini: '+16 days of reading a year', text: 'more reading growth a year for the typical charter student vs. matched district peers', src: 'Stanford CREDO, 2023', url: 'https://ncss3.stanford.edu/executive-summary/' },
      evidence: [
        { t: 'Across 29 states, D.C. and New York City, charter students gained 16 extra days of learning in reading and 6 in math per year.', src: 'CREDO NCSS3, 2023', url: 'https://credo.stanford.edu/wp-content/uploads/2023/06/NCSS3-Press-Release-.pdf' },
        { t: 'The gains were largest for Black and Hispanic students and students in poverty: the kids district schools serve worst.', src: 'CREDO NCSS3, 2023', url: 'https://ncss3.stanford.edu/executive-summary/' },
      ],
      tradeoff: 'Results swing widely by school and state. Bad charters exist and should close fast. Rural families may have few options to choose from.',
      move: { t: 'Find out what choices your state already allows. Most parents don\u2019t know.', label: 'Check your state', url: 'https://www.edchoice.org/all-programs/' },
      post: { t: 'Income Policy #3: School Choice', url: SITE + '/post/school-choice' },
    },
    {
      id: 'housing', region: 'build', short: 'Legalize homes',
      title: 'Legalize homes',
      road: 'Let owners build apartments, duplexes and backyard units near jobs and transit. Drop parking mandates.',
      live: 'shelter',
      stat: { big: '+12% / +1%', text: 'Minneapolis grew its housing stock 12% from 2017\u201322 while rents rose 1%', src: 'Pew, 2024', url: 'https://www.pew.org/en/research-and-analysis/articles/2024/01/04/minneapolis-land-use-reforms-offer-a-blueprint-for-housing-affordability' },
      evidence: [
        { t: 'Minneapolis ended parking minimums and upzoned its transit corridors. Pew credits the building boom that followed for keeping rents nearly flat.', src: 'Pew, 2024', url: 'https://www.pew.org/en/research-and-analysis/articles/2024/01/04/minneapolis-land-use-reforms-offer-a-blueprint-for-housing-affordability' },
        { t: 'The honest caveat: the Minneapolis Fed finds weak demand explains much of the flat rent, and new construction has since stalled.', src: 'Minneapolis Fed, 2026', url: 'https://www.minneapolisfed.org/article/2026/minneapolis-2040-plan-indicators-point-to-stable-rents-stalled-development' },
      ],
      tradeoff: 'Zoning reform is necessary, not sufficient. High rates and building costs can still freeze construction. Neighbors will see change.',
      move: { t: 'Go to one city council or planning meeting this year and speak up for new homes.', label: 'Find your city\u2019s calendar', url: 'https://www.usa.gov/local-governments' },
    },
    {
      id: 'energy', region: 'build', short: 'Build energy abundance',
      title: 'Build energy abundance',
      road: 'Shorten permits and grid hookups for every kind of power: gas, nuclear, solar, wind and the lines that carry it.',
      live: 'electricity',
      stat: { big: '61 months', text: 'median wait from grid-connection request to operation, for projects built in 2025', src: 'Berkeley Lab, 2026', url: 'https://emp.lbl.gov/queues' },
      evidence: [
        { t: 'Power projects now wait over five years to connect to the grid, up from under two years in the early 2000s.', src: 'Berkeley Lab, Queued Up', url: 'https://emp.lbl.gov/queues' },
        { t: 'Most projects that ask to connect are never built. The line is the bottleneck, not the ideas.', src: 'Berkeley Lab, Queued Up', url: 'https://emp.lbl.gov/queues' },
      ],
      tradeoff: 'Environmental review exists for real reasons. Faster can\u2019t mean careless, and land fights don\u2019t disappear.',
      move: { t: 'See the backlog in your region, then ask your utility commission what it\u2019s doing about it.', label: 'See the grid backlog', url: 'https://emp.lbl.gov/queues' },
      post: { t: 'The Ground Beneath US', url: SITE + '/post/the-question-beneath-energy-independence' },
    },
    {
      id: 'money', region: 'gov', short: 'Separate money & state',
      title: 'Separate money and state',
      road: 'Money that holds its value. Rules over discretion, and no printing press for politicians\u2019 promises.',
      live: 'cpi',
      stat: { big: '2%', text: 'The Fed\u2019s own inflation target. Judge it by its own yardstick.', src: 'Federal Reserve', url: 'https://www.federalreserve.gov/faqs/economy_14400.htm' },
      evidence: [
        { t: 'Inflation is a tax nobody voted for, and it hits savers and wage earners before it hits asset owners.', src: 'Jack\u2019s take', url: SITE + '/post/end-the-fed' },
        { t: 'The money supply (M2) is one of the live numbers above. Watch it alongside prices.', src: 'Federal Reserve via FRED', url: 'https://fred.stlouisfed.org/series/M2SL' },
      ],
      tradeoff: 'Rigid rules can tie hands in a true panic like 2008 or 2020. Most economists want a central bank; the fight is over how much power it gets.',
      move: { t: 'Read the Fed\u2019s own statement on its goal. Then check the inflation number above against it.', label: 'Read the Fed\u2019s goal', url: 'https://www.federalreserve.gov/faqs/economy_14400.htm' },
      post: { t: 'We Started a Country Over a Tea Tax. This One\u2019s Worse', url: SITE + '/post/end-the-fed' },
    },
    {
      id: 'debt', region: 'gov', short: 'Stop the debt spiral',
      title: 'Stop the debt spiral',
      road: 'A fiscal rule that balances the budget before interest. Pay for what we promise.',
      live: 'fed_interest',
      stat: { big: '+11%', text: 'rise in interest on the federal debt in fiscal 2026. Interest now costs more than defense.', src: 'CBO, 2026', url: 'https://www.cbo.gov/system/files/2026-10/61985-MBR.pdf' },
      evidence: [
        { t: 'Interest on the debt grew $115 billion in fiscal 2026, the fastest-growing line in the budget.', src: 'CBO Monthly Budget Review', url: 'https://www.cbo.gov/system/files/2026-10/61985-MBR.pdf' },
        { t: 'CBO projects interest spending above defense spending in every year of its outlook.', src: 'CBO baseline, Feb 2026', url: 'https://www.cbo.gov/publication/61172' },
      ],
      tradeoff: 'Every fix cuts something people like or raises a tax someone pays. That\u2019s why nobody does it.',
      move: { t: 'Try balancing the budget yourself. It\u2019s harder, and more clarifying, than any speech.', label: 'Try the Debt Fixer', url: 'https://www.crfb.org/debtfixer' },
      post: { t: 'Debt. Death. Spiral.', url: SITE + '/post/debt-death-spiral' },
    },
    {
      id: 'trusts', region: 'gov', short: 'No trading on secrets',
      title: 'Politicians shouldn\u2019t trade on what they know',
      road: 'Members of Congress and senior officials hold blind trusts or index funds. Nothing else.',
      stat: { big: '45 days', mini: '45 days to disclose a trade', text: 'how long members of Congress get to disclose a stock trade', src: 'STOCK Act, 2012', url: 'https://www.congress.gov/bill/112th-congress/senate-bill/2038' },
      evidence: [
        { t: 'Lawmakers write the rules that move markets, sit in closed briefings, and may legally trade individual stocks, as long as they report it later.', src: 'STOCK Act, 2012', url: 'https://www.congress.gov/bill/112th-congress/senate-bill/2038' },
      ],
      tradeoff: 'Forced divestment is a real cost and may keep some people out of office. A narrow ban is easier to pass than a perfect one.',
      move: { t: 'Ask your representative one question: will you back a stock-trading ban?', label: 'Find your representative', url: 'https://www.congress.gov/members/find-your-member' },
      post: { t: 'Blind Trusts', url: SITE + '/post/a-blind-politician-is-a-moral-politician' },
    },
    {
      id: 'growth', region: 'life', short: 'Grow out of poverty',
      title: 'Grow the world out of poverty',
      road: 'Open trade, secure property, cheap energy: the recipe behind the biggest drop in poverty in history.',
      live: 'extreme_poverty',
      stat: { big: '47% \u2192 10%', text: 'share of humanity in extreme poverty, 1981 to 2024', src: 'World Bank', url: 'https://data.worldbank.org/indicator/SI.POV.DDAY' },
      evidence: [
        { t: 'Most of the drop came in countries whose economies opened up and grew fast, led by China, India, Vietnam and Indonesia.', src: 'World Bank PIP', url: 'https://pip.worldbank.org/' },
        { t: 'Aid helps at the margins. Growth does the heavy lifting.', src: 'Jack\u2019s take', url: SITE + '/post/there-re-levels-to-this' },
        { t: 'The chart above updates live from the World Bank every time this page loads.', src: 'World Bank API', url: 'https://data.worldbank.org/indicator/SI.POV.DDAY' },
      ],
      tradeoff: 'Trade has losers at home too. The \u201cChina shock\u201d hollowed out real towns. Help displaced workers directly instead of taxing everyone\u2019s groceries.',
      move: { t: 'Share the chart above with one person who thinks the world is getting worse.', label: 'Jump to the chart', url: '#chart' },
      post: { t: 'Half the World Escaped Poverty. Our Language Never Caught Up.', url: SITE + '/post/there-re-levels-to-this' },
    },
    {
      id: 'addiction', region: 'life', short: 'Treat addiction, make pharma pay',
      title: 'Treat addiction like the disease it is. Make the pushers pay.',
      road: 'Make treatment and naloxone easy to get in clinics, ERs and jails, and hold the companies that flooded towns with pills to account.',
      live: 'overdose_deaths',
      stat: { big: '1 in 4', text: 'US adults who need opioid addiction treatment get the medications proven to keep them alive', src: 'CDC, 2024 (2022 data)', url: 'https://www.cdc.gov/mmwr/volumes/73/wr/mm7325a1.htm' },
      evidence: [
        { t: 'Purdue Pharma, the maker of OxyContin, pleaded guilty in 2020 to three federal felonies, including misleading the DEA and paying doctors to write more prescriptions.', src: 'DOJ, 2020', url: 'https://www.justice.gov/opa/pr/justice-department-announces-global-resolution-criminal-and-civil-investigations-opioid' },
        { t: 'Drugmakers, distributors and pharmacies have agreed to roughly $50 billion in opioid settlements, with most of it earmarked for treatment and prevention.', src: 'Healthcare Dive', url: 'https://www.healthcaredive.com/news/drug-distributors-300M-settlement-opioid-health-plans/725873/' },
        { t: 'Methadone, buprenorphine and naltrexone are FDA-approved, effective, and save lives. Most people who need them never get them.', src: 'National Academies, 2019', url: 'https://www.nationalacademies.org/read/25310/chapter/2' },
        { t: 'In Demon Copperhead, Kingsolver\u2019s hero is born in a single-wide trailer to a teenage mother passed out from drugs. Big Pharma and a blind government let it happen. Trauma isn\u2019t our fault, but healing is our responsibility.', src: 'Jack\u2019s take', url: SITE + '/post/america-s-dog' },
      ],
      tradeoff: 'Settlement money is one-time and easy to divert into other budgets. Medicine isn\u2019t a cure-all either: recovery sticks when people also have housing, work and somebody who shows up.',
      move: { t: 'Carry naloxone. It reverses an overdose, it\u2019s been sold over the counter since 2023, and it could save a stranger tonight.', label: 'Learn about naloxone', url: 'https://www.fda.gov/news-events/press-announcements/fda-approves-first-over-counter-naloxone-nasal-spray' },
      post: { t: 'The Dog of America', url: SITE + '/post/america-s-dog' },
    },
  ];

  // ---------- helpers ----------
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtDate = (iso) => { try { return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); } catch (e) { return ''; } };
  const timeout = (ms) => new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  const getJSON = (url, ms = 8000) => Promise.race([fetch(url, { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }), timeout(ms)]);
  const big = (d) => {
    const r = String(d).match(/^([-+$]?[\d.,]+)\s*[-\u2013]\s*([\d.,]+)(.*)$/);
    if (r) return `${esc(r[1])}\u2013${esc(r[2])}${/^\s*%?\s*$/.test(r[3]) ? esc(r[3].trim()) : `<small>${esc(r[3])}</small>`}`;
    const m = String(d).match(/^([-+$]?[\d.,]+[%kMBT]?)(.*)$/); return m && m[2].trim() ? `${esc(m[1])}<small>${esc(m[2])}</small>` : esc(d);
  };
  const FLAG = {
    stale: ['Latest available', 'The source hasn\u2019t published a newer number yet.'],
    held: ['Held', 'Today\u2019s update failed, so this is the last good number.'],
    needs_review: ['Under review', 'The new number jumped more than expected, so the last good one stays up until it\u2019s checked.'],
  };
  const THEME_IDS = new Set(THEMES.flatMap((t) => t.ids));
  const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
  const TAGWORD = { better: 'Getting better', bad: 'Still bad', neutral: 'Watching' };

  const CSS = `
  :host { display: block; width: 100%; --bg: #f5f0e8; --ink: #1a1a1a; --sub: #666666; --grid: #e8e0d0; --card: #fbf8f2;
    --see: #10b981; --fix: #f97316; --book: #6366f1; --seeInk: #047857; --fixInk: #c2410c;
    --serif: 'Lora', Georgia, 'Times New Roman', serif; --sans: 'Nunito', 'Nunito Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
    color: var(--ink); background: var(--bg); font-family: var(--sans); -webkit-font-smoothing: antialiased; }
  * { box-sizing: border-box; }
  a { color: inherit; }
  .wrap { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
  section { padding: 72px 0; border-top: 1px solid var(--grid); }
  section:first-of-type { border-top: 0; }
  .eyebrow { font: 800 12px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--sub); display: flex; align-items: center; gap: 8px; margin: 0 0 16px; }
  .eyebrow i { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
  h1, h2, h3 { font-family: var(--serif); font-weight: 400; margin: 0; letter-spacing: -.01em; }
  h1 { font-size: clamp(38px, 6vw, 68px); line-height: 1.05; }
  h2 { font-size: clamp(28px, 3.6vw, 42px); line-height: 1.12; }
  h3 { font-size: 22px; line-height: 1.25; }
  .lede { font: 400 19px/1.6 var(--serif); color: #333; max-width: 680px; margin: 20px 0 0; }
  .sub { color: var(--sub); font-size: 15px; line-height: 1.55; }
  .hl-g { box-shadow: inset 0 -0.22em 0 rgba(16,185,129,.35); }
  .hl-o { box-shadow: inset 0 -0.22em 0 rgba(249,115,22,.35); }
  .btns { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
  .btn { display: inline-flex; align-items: center; gap: 8px; min-height: 46px; padding: 0 22px; border-radius: 999px; font: 800 15px/1 var(--sans); text-decoration: none; cursor: pointer; border: 2px solid var(--ink); background: var(--ink); color: var(--bg); transition: transform .15s ease, background .15s ease; }
  .btn:hover { transform: translateY(-1px); }
  .btn.ghost { background: transparent; color: var(--ink); }
  .btn:focus-visible, button:focus-visible, a:focus-visible { outline: 3px solid var(--book); outline-offset: 2px; }
  .live { display: inline-flex; align-items: center; gap: 8px; font: 700 13px/1.3 var(--sans); color: var(--sub); margin-top: 28px; }
  .pulse { width: 9px; height: 9px; border-radius: 50%; background: var(--see); position: relative; flex: none; }
  .pulse::after { content: ''; position: absolute; inset: -4px; border-radius: 50%; border: 2px solid var(--see); opacity: .6; animation: ping 2s ease-out infinite; }
  .pulse.off { background: #b8ad99; } .pulse.off::after { display: none; }
  @keyframes ping { from { transform: scale(.6); opacity: .7; } to { transform: scale(1.6); opacity: 0; } }

  /* hero */
  .hero { padding: 64px 0 72px; }
  .pairs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 44px; }
  .pair { background: var(--card); border: 1px solid var(--grid); border-radius: 16px; padding: 22px 22px 20px; display: flex; flex-direction: column; gap: 6px; min-height: 172px; }
  .pair .k { font: 800 12px/1.2 var(--sans); letter-spacing: .08em; text-transform: uppercase; color: var(--sub); display: flex; align-items: center; gap: 8px; }
  .pair .v { font: 900 44px/1 var(--sans); letter-spacing: -.02em; margin-top: 6px; }
  .pair .v small, .card .num small, .fact .fv small { font-size: .5em; font-weight: 800; margin-left: .2em; letter-spacing: 0; }
  .pair .l { font: 600 15px/1.4 var(--sans); }
  .pair .still { margin-top: auto; padding-top: 12px; border-top: 1px dashed var(--grid); font: 700 14px/1.4 var(--sans); display: flex; gap: 8px; align-items: baseline; }
  .tag { display: inline-flex; align-items: center; gap: 6px; font: 800 11px/1 var(--sans); letter-spacing: .06em; text-transform: uppercase; padding: 5px 9px 5px 7px; border-radius: 999px; background: #efe8db; color: var(--ink); white-space: nowrap; }
  .dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; flex: none; box-sizing: border-box; }
  .dot.better { background: var(--see); }
  .dot.bad { background: transparent; border: 2px solid var(--fix); }
  .dot.neutral { background: #c9bfae; width: 7px; height: 7px; }

  /* dashboard */
  .head { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap; }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; }
  .chip { min-height: 40px; padding: 0 16px; border-radius: 999px; border: 1.5px solid var(--grid); background: transparent; font: 700 14px/1 var(--sans); color: var(--ink); cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }
  .chip[aria-pressed="true"] { background: var(--ink); color: var(--bg); border-color: var(--ink); }
  .chip .n { font-weight: 800; opacity: .6; }
  .theme { margin-top: 36px; }
  .theme h3 { font: 800 13px/1 var(--sans); letter-spacing: .12em; text-transform: uppercase; color: var(--sub); margin-bottom: 14px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 14px; }
  .card { background: var(--card); border: 1px solid var(--grid); border-radius: 14px; padding: 18px 18px 16px; display: flex; flex-direction: column; gap: 6px; }
  .card[hidden] { display: none; }
  .card .top { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px 10px; }
  .card .lbl { font: 700 15px/1.3 var(--sans); margin-top: 6px; }
  .card .num { font: 900 32px/1.05 var(--sans); letter-spacing: -.02em; margin-top: 4px; }
  .card .chg { font: 700 14px/1.35 var(--sans); }
  .card .chg .arw { font-weight: 900; }
  .card .not { font: 400 13.5px/1.5 var(--serif); color: #4a4a4a; border-top: 1px dashed var(--grid); margin-top: 8px; padding-top: 10px; }
  .card .not b { font-family: var(--sans); font-weight: 800; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--sub); display: block; margin-bottom: 2px; }
  .card .src { font: 600 12px/1.3 var(--sans); color: var(--sub); margin-top: auto; padding-top: 8px; }
  .flag { display: inline-flex; align-items: center; gap: 6px; font: 800 11px/1 var(--sans); letter-spacing: .06em; text-transform: uppercase; padding: 4px 9px 4px 7px; border-radius: 999px; border: 1.5px solid var(--grid); color: var(--sub); white-space: nowrap; }
  .flag .pulse { width: 7px; height: 7px; }
  .card .flagnote { font: 600 13px/1.45 var(--sans); color: var(--sub); }
  .card .src a { color: var(--sub); }
  .morewrap { display: none; flex-wrap: wrap; align-items: center; gap: 12px 16px; margin-top: 24px; }
  #now.filtered .morewrap { display: none !important; }
  .morenote { font: 600 14px/1.4 var(--sans); color: var(--sub); }
  .empty { padding: 24px; border: 1px dashed var(--grid); border-radius: 14px; color: var(--sub); }

  /* chart */
  .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 28px; }
  .chartbox { margin-top: 20px; background: var(--card); border: 1px solid var(--grid); border-radius: 18px; padding: 24px 24px 18px; }
  .finding { font: 400 clamp(22px, 2.6vw, 30px)/1.25 var(--serif); }
  .finding strong { font-family: var(--sans); font-weight: 900; }
  .ctitle { font: 700 14px/1.4 var(--sans); color: var(--sub); margin-top: 6px; }
  svg.chart { width: 100%; height: auto; display: block; margin-top: 16px; overflow: visible; }
  svg.chart text { font-family: var(--sans); font-size: 12px; fill: var(--sub); }
  svg.chart .ends text { font-size: 14px; font-weight: 900; fill: var(--ink); }
  svg.chart.narrow text { font-size: 21px; }
  svg.chart.narrow .ends text { font-size: 24px; }
  .cfoot { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; font: 600 12.5px/1.5 var(--sans); color: var(--sub); margin-top: 10px; }
  .cfoot a { color: var(--sub); }
  .caveat { font: 400 14px/1.55 var(--serif); color: #4a4a4a; margin-top: 12px; }

  /* the map */
  .legend { display: flex; gap: 18px; flex-wrap: wrap; font: 700 13px/1.4 var(--sans); color: var(--sub); margin-top: 20px; }
  .legend span { display: inline-flex; align-items: center; gap: 8px; }
  .mapbox { margin-top: 36px; position: relative; }
  .line { display: grid; grid-template-columns: 200px 1fr; gap: 20px; align-items: center; padding: 18px 0; }
  .line + .line { border-top: 1px dashed var(--grid); }
  .rname { font: 900 17px/1.2 var(--sans); }
  .rblurb { font: 400 14px/1.45 var(--serif); color: var(--sub); margin-top: 4px; }
  .track { position: relative; display: flex; align-items: center; gap: 0; min-height: 64px; }
  .rail { position: absolute; left: 0; right: 0; top: 50%; height: 6px; margin-top: -3px; background: var(--fix); border-radius: 6px; opacity: .9; }
  .rail::after { content: ''; position: absolute; right: -2px; top: 50%; transform: translateY(-50%); border-left: 12px solid var(--fix); border-top: 9px solid transparent; border-bottom: 9px solid transparent; }
  .start, .end { position: relative; z-index: 1; font: 800 11px/1.15 var(--sans); letter-spacing: .06em; text-transform: uppercase; background: var(--bg); padding: 6px 10px; border: 2px solid var(--ink); border-radius: 999px; white-space: nowrap; }
  .end { background: var(--ink); color: var(--bg); margin-right: 14px; }
  .stops { position: relative; z-index: 1; flex: 1; display: flex; justify-content: space-evenly; gap: 8px; padding: 0 10px; }
  .stop { appearance: none; background: transparent; border: 0; padding: 0; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 8px; font: 800 13px/1.2 var(--sans); color: var(--ink); max-width: 150px; text-align: center; }
  .stop .o { width: 26px; height: 26px; border-radius: 50%; background: var(--bg); border: 5px solid var(--fix); transition: transform .15s ease, background .15s ease; }
  .stop:hover .o { transform: scale(1.15); }
  .stop[aria-expanded="true"] .o { background: var(--ink); border-color: var(--ink); transform: scale(1.2); }
  .stop .nm { background: var(--bg); padding: 2px 6px; border-radius: 6px; }
  .stop .lv { font: 700 11px/1 var(--sans); color: var(--sub); }
  .stop .lvsrc { font-weight: 600; }

  .detail { margin: 8px 0 24px; background: var(--card); border: 1px solid var(--grid); border-left: 6px solid var(--fix); border-radius: 18px; padding: 32px; display: grid; grid-template-columns: 1.15fr 1fr; gap: 0 36px; animation: rise .25s ease; }
  .detail:focus { outline: none; }
  @keyframes rise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  .detail .rg { font: 800 12px/1 var(--sans); letter-spacing: .12em; text-transform: uppercase; color: var(--fixInk); }
  .detail h3 { font-size: clamp(26px, 3vw, 34px); margin-top: 10px; }
  .detail .rd { font: 400 18px/1.55 var(--serif); margin-top: 12px; }
  .block { margin-top: 22px; }
  .block > b { display: block; font: 800 12px/1 var(--sans); letter-spacing: .12em; text-transform: uppercase; color: var(--sub); margin-bottom: 10px; }
  .ev { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; }
  .ev li { font: 400 15.5px/1.55 var(--serif); padding-left: 16px; position: relative; }
  .ev li::before { content: ''; position: absolute; left: 0; top: .7em; width: 7px; height: 7px; border-radius: 50%; background: var(--fix); }
  .ev .s { font: 700 12.5px/1 var(--sans); color: var(--sub); white-space: nowrap; }
  .ev .s a { color: var(--sub); }
  .trade { font: 400 15.5px/1.55 var(--serif); }
  .facts { display: flex; flex-direction: column; gap: 14px; }
  .fact { background: var(--bg); border: 1px solid var(--grid); border-radius: 14px; padding: 18px; }
  .fact .fk { font: 800 11px/1 var(--sans); letter-spacing: .1em; text-transform: uppercase; color: var(--sub); display: flex; align-items: center; gap: 8px; }
  .fact .fv { font: 900 34px/1.05 var(--sans); letter-spacing: -.02em; margin-top: 8px; }
  .fact .ft { font: 600 14.5px/1.45 var(--sans); margin-top: 4px; }
  .fact .ctx { font: 400 14px/1.5 var(--serif); color: #444; margin: 8px 0 0; }
  .fact .fs { font: 600 12px/1.3 var(--sans); color: var(--sub); margin-top: 8px; }
  .fact .fs a { color: var(--sub); }
  .moveb { background: var(--ink); color: var(--bg); border-radius: 14px; padding: 20px; }
  .moveb .fk { color: #cfc6b6; }
  .moveb p { font: 400 16px/1.5 var(--serif); margin: 8px 0 14px; }
  .moveb a.go { display: inline-flex; align-items: center; min-height: 44px; padding: 0 18px; border-radius: 999px; background: var(--fix); color: var(--ink); font: 800 14px/1 var(--sans); text-decoration: none; }
  .readon { display: inline-flex; gap: 8px; align-items: center; font: 800 15px/1.4 var(--sans); text-decoration: none; border-bottom: 2px solid var(--fix); padding-bottom: 2px; margin-top: 6px; }
  .pager { display: flex; justify-content: space-between; gap: 12px; margin-top: 32px; grid-column: 1 / -1; border-top: 1px dashed var(--grid); padding-top: 18px; }
  .pager button { appearance: none; background: none; border: 0; cursor: pointer; font: 800 14px/1.3 var(--sans); color: var(--ink); min-height: 44px; padding: 0 4px; text-align: left; }
  .pager button:last-child { text-align: right; }

  /* your move */
  .subpanel { margin-top: 36px; background: var(--ink); color: var(--bg); border-radius: 20px; padding: 36px; display: grid; grid-template-columns: 1.4fr auto; gap: 32px; align-items: center; }
  .subpanel .k-in { font: 800 12px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: #cfc6b6; margin: 0; }
  .subpanel h3 { font-size: clamp(24px, 2.6vw, 32px); line-height: 1.2; margin-top: 12px; color: var(--bg); }
  .subpanel p { font: 400 17px/1.6 var(--serif); color: #e7e0d3; margin: 10px 0 0; }
  .btn.onink { background: var(--bg); color: var(--ink); border-color: var(--bg); }
  .also { display: grid; grid-template-columns: 1fr 1fr; gap: 16px 48px; margin-top: 36px; }
  .alt { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; padding-top: 20px; border-top: 1px solid var(--grid); }
  .alt h3 { font: 900 17px/1.3 var(--sans); }
  .alt p { font: 400 15.5px/1.55 var(--serif); color: #333; margin: 0; max-width: 60ch; }
  .alt .links { display: flex; flex-wrap: wrap; gap: 8px 24px; }
  .alt .links a { font: 800 15px/1.4 var(--sans); text-decoration: none; border-bottom: 2px solid var(--fix); padding: 8px 0 2px; }
  .chartcta { font: 400 16px/1.55 var(--serif); color: #333; margin: 18px 0 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 14px; }
  button.readon { appearance: none; background: none; border: 0; border-bottom: 2px solid var(--fix); border-radius: 0; color: var(--ink); cursor: pointer; padding: 8px 0 2px; }
  .livemark { width: 7px; height: 7px; border-radius: 50%; background: var(--see); box-shadow: 0 0 0 2px rgba(16,185,129,.28); display: inline-block; flex: none; margin-right: 6px; vertical-align: 1px; }
  .legstop { position: relative; width: 26px; height: 12px; flex: none; display: inline-block; }
  .legstop::before { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 3px; margin-top: -1.5px; background: var(--fix); border-radius: 2px; }
  .legstop::after { content: ''; position: absolute; left: 50%; top: 50%; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%; background: var(--bg); border: 3px solid var(--fix); box-sizing: border-box; }
  .dtools { grid-column: 1 / -1; display: flex; justify-content: flex-end; gap: 6px; margin: -14px -12px 4px 0; }
  .tool { appearance: none; background: transparent; border: 0; border-radius: 999px; min-height: 44px; padding: 0 12px; display: inline-flex; align-items: center; gap: 7px; font: 800 14px/1 var(--sans); color: var(--ink); cursor: pointer; }
  .tool:hover { background: #efe8db; }
  .how { margin-top: 48px; font: 400 15px/1.6 var(--serif); color: var(--sub); max-width: 760px; }
  .how a { color: var(--ink); }
  .toast { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); background: var(--ink); color: var(--bg); font: 700 14px/1 var(--sans); padding: 14px 18px; border-radius: 999px; opacity: 0; transition: opacity .2s; pointer-events: none; z-index: 10; }
  .toast.on { opacity: 1; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

  @media (max-width: 900px) {
    .pairs, .also { grid-template-columns: 1fr; }
    .subpanel { grid-template-columns: 1fr; padding: 26px; gap: 20px; }
    .dtools { justify-content: space-between; margin: -8px -8px 6px -8px; }
    .pair { min-height: 0; }
    .line { grid-template-columns: 1fr; gap: 12px; }
    .track { flex-direction: column; align-items: stretch; min-height: 0; padding-left: 22px; }
    .rail { left: 9px; right: auto; top: 0; bottom: 0; width: 6px; height: auto; margin-top: 0; }
    .rail::after { right: auto; left: 50%; top: auto; bottom: -4px; transform: translateX(-50%); border-left: 9px solid transparent; border-right: 9px solid transparent; border-top: 12px solid var(--fix); border-bottom: 0; }
    .start, .end { align-self: flex-start; margin: 0 0 0 -22px; }
    .end { margin-top: 4px; margin-bottom: 8px; }
    .stops { flex-direction: column; align-items: stretch; padding: 10px 0; gap: 4px; }
    .stop { flex-direction: row; max-width: none; text-align: left; gap: 14px; min-height: 48px; margin-left: -30px; }
    .stop .o { flex: none; }
    .stop .txt { display: flex; flex-direction: column; gap: 3px; }
    .detail { grid-template-columns: 1fr; padding: 22px; gap: 0; }
    /* Number first, then the argument, then the move: flatten both columns and reorder. */
    .detail > div:not(.dtools), .detail > .facts { display: contents; }
    .detail .fact { order: 1; margin-top: 14px; }
    .detail .facts > .fact:first-child { margin-top: 22px; }
    .detail .block { order: 2; }
    .detail .moveb { order: 3; margin-top: 22px; }
    .detail .pager { order: 4; }
    #now.compact:not(.filtered) .theme .card:not(.lead) { display: none; }
    #now.compact:not(.filtered) .theme { margin-top: 28px; }
    .morewrap { display: flex; }
    section { padding: 52px 0; }
  }
  @media (min-width: 901px) { .stop .txt { display: flex; flex-direction: column; align-items: center; gap: 4px; } }
  @media (prefers-reduced-motion: reduce) { *, *::after { animation: none !important; transition: none !important; } }
  `;

  class BetterMap extends HTMLElement {
    constructor() {
      super();
      this.root = this.attachShadow({ mode: 'open' });
      // Start from the snapshot baked in at build time, then swap in live data.
      this.ticker = TICKER_SNAPSHOT; this.tickerState = TICKER_SNAPSHOT ? 'checking' : 'loading';
      this.filter = 'all'; this.series = 'poverty'; this.open = 'licensing';
      this.showAll = false;
      try { const q = new URLSearchParams(location.search).get('road'); if (q) { this.open = q; this.deepLink = true; } } catch (e) {} this.wbCache = {};
      // On a phone an open road is ~1,800px tall and hides the rest of the map, so start closed.
      if (!this.deepLink && window.matchMedia && window.matchMedia('(max-width: 900px)').matches) this.open = null;
      if (this.view === 'numbers') { this.open = null; this.deepLink = false; this.showAll = true; }
    }

    connectedCallback() {
      if (this._init) return; this._init = true;
      this.loadFonts();
      this.root.innerHTML = `<style>${CSS}</style><div id="app"></div><div class="toast" role="status" aria-live="polite"></div>`;
      this.app = this.root.getElementById('app');
      this.render();
      this.refresh();
      if (this.view === 'numbers') { if (location.hash === '#numbers') setTimeout(() => this.scrollIntoView({ behavior: 'smooth', block: 'start' }), 500); return; }
      this.loadSeries(this.series);
      let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => this.drawChart(), 200); });
    }

    loadFonts() {
      const id = 'bb-map-fonts';
      if (document.getElementById(id)) return;
      const l = document.createElement('link');
      l.id = id; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Lora:wght@400;500&family=Nunito:wght@600;700;800;900&display=swap';
      document.head.appendChild(l);
    }

    async refresh() {
      try {
        this.ticker = await getJSON(TICKER_URL);
        this.tickerState = 'live';
      } catch (e) {
        this.ticker = TICKER_SNAPSHOT; this.tickerState = TICKER_SNAPSHOT ? 'saved' : 'failed';
      }
      this.render();
      if (this.deepLink) { this.deepLink = false; setTimeout(() => { const d = this.root.getElementById('bb-detail'); if (d && d.firstElementChild) d.firstElementChild.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 400); }
    }

    async loadSeries(key) {
      const s = SERIES[key];
      if (!this.wbCache[key]) {
        try {
          const j = await getJSON(WB(s.ind));
          const rows = (j[1] || []).filter((d) => d.value != null).map((d) => [+d.date, +d.value]).sort((a, b) => a[0] - b[0]);
          if (rows.length < 5) throw new Error('short');
          this.wbCache[key] = { rows, live: true, updated: j[0] && j[0].lastupdated };
        } catch (e) {
          this.wbCache[key] = { rows: s.snap, live: false };
        }
      }
      if (this.series === key) this.drawChart();
    }

    ind(id) { return this.ticker && (this.ticker.indicators || []).find((d) => d.id === id); }

    toast(msg) {
      const t = this.root.querySelector('.toast'); t.textContent = msg; t.classList.add('on');
      clearTimeout(this._t); this._t = setTimeout(() => t.classList.remove('on'), 2200);
    }

    // 'map' is the homepage; 'numbers' (the <bb-numbers> tag) is the live-numbers library on Explore.
    get view() { return 'map'; }

    // ---------- render ----------
    render() {
      const T = this.ticker;
      const asOf = T ? fmtDate(T.generated_at) : '';
      if (this.view === 'numbers') {
        this.app.innerHTML = this.dashboard(asOf);
        this.bind();
        return;
      }
      this.app.innerHTML = `
        ${this.hero(asOf)}
        ${this.chartSection()}
        ${this.mapSection()}
        ${this.moveSection()}`;
      this.bind();
      this.drawChart();
      if (this.open) this.showRoad(this.open, false);
    }

    // Jobs numbers swing week to week, so pick the halves by their tags:
    // the better half from whichever jobs number improved, the still half from one that didn't.
    workPair() {
      const get = (ids) => ids.map((id) => this.ind(id)).filter(Boolean);
      const good = get(['prime_age_epop', 'unemployment', 'payrolls']).find((d) => d.tag === 'better')
        || get(['unemployment', 'prime_age_epop', 'payrolls'])[0];
      const still = get(['real_wages', 'participation', 'unemployment', 'prime_age_epop', 'payrolls']).find((d) => d.tag === 'bad' && d !== good)
        || (good && good.id !== 'real_wages' ? this.ind('real_wages') : null);
      return { good, still };
    }

    hero(asOf) {
      const pov = this.ind('extreme_poverty'), kid = this.ind('child_mortality');
      const { good: jobs, still: jobsStill } = this.workPair();
      const jobsMove = (d) => `the economy ${d.change < 0 ? 'lost' : 'added'} ${esc(String(d.change_display).replace(/^[-+]/, ''))} jobs last month`;
      const card = (d, key, still, stillTag = 'bad', head = null) => d ? `
        <div class="pair">
          <div class="k"><span class="dot ${esc(d.tag)}"></span>${esc(key)}</div>
          <div class="v">${head ? head.v : big(d.display)}</div>
          <div class="l">${head ? head.l : `${esc(d.label)}: ${esc(d.change_display)} ${esc(d.change_label)}`}</div>
          <div class="still"><span class="dot ${esc(stillTag)}"></span><span>${still}</span></div>
        </div>` : `<div class="pair"><div class="k">Loading live data\u2026</div></div>`;
      // Lead with the monthly change for payrolls: the story is the flow, not the 159M stock.
      const jobsHead = jobs && jobs.id === 'payrolls' ? { v: big(jobs.change_display), l: `Jobs ${jobs.change < 0 ? 'lost' : 'added'} last month (${esc(jobs.display)} in all)` } : null;
      const jobsStillText = jobsStill
        ? `${jobsStill.tag === 'bad' ? 'But' : 'And'} ${jobsStill.id === 'payrolls' ? jobsMove(jobsStill) : `${esc(lower(jobsStill.label))}: ${esc(jobsStill.change_display)} ${esc(jobsStill.change_label)}`}.`
        : 'But pay hasn\u2019t kept up for everyone.';
      const povStill = pov ? (pov.secondary ? `${esc(pov.secondary)} live on under $3 a day.` : 'Hundreds of millions still live on under $3 a day.') : '';
      return `
      <section class="hero" aria-labelledby="bb-h1"><div class="wrap">
        <p class="eyebrow"><i style="background:var(--book)"></i>The better map</p>
        <h1 id="bb-h1">Our world is <span class="hl-g">better</span>.<br>And still <span class="hl-o">bad</span>.</h1>
        <p class="lede">Here\u2019s the map: where we actually are, how far we\u2019ve come, and ten roads to somewhere better. Live numbers, real evidence, and the honest trade-offs.</p>
        <div class="pairs">
          ${card(pov, 'Poverty', povStill)}
          ${card(kid, 'Child survival', 'Millions of kids still die before 5, mostly from things we know how to prevent.')}
          ${card(jobs, 'Work', jobsStillText, jobsStill ? jobsStill.tag : 'bad', jobsHead)}
        </div>
        <p class="live"><span class="pulse ${this.tickerState === 'live' ? '' : 'off'}"></span>${{
          live: `Live. Numbers refreshed ${esc(asOf)} from BLS, BEA, the Fed, CDC and the World Bank.`,
          checking: `Showing the saved numbers from ${esc(asOf)} while checking for today\u2019s\u2026`,
          saved: `Showing the last saved numbers (${esc(asOf)}). Live data didn\u2019t load.`,
          loading: 'Loading live numbers\u2026',
          failed: 'The live numbers didn\u2019t load.',
        }[this.tickerState]}</p>
        <div class="btns">
          <a class="btn" href="#roads" data-jump="roads">Explore the roads to better</a>
          <button class="btn ghost" data-act="subscribe">Get it weekly, free</button>
          <a class="btn ghost" href="${SITE}/explore#numbers" target="_top">See all ${(this.ticker && (this.ticker.indicators || []).filter((d) => THEME_IDS.has(d.id)).length) || 17} live numbers</a>
        </div>
      </div></section>`;
    }

    dashboard(asOf) {
      const items = ((this.ticker && this.ticker.indicators) || []).filter((d) => THEME_IDS.has(d.id));
      const counts = { all: items.length, better: 0, bad: 0, neutral: 0 };
      items.forEach((d) => { counts[d.tag] = (counts[d.tag] || 0) + 1; });
      const chip = (k, label, dot) => `<button class="chip" data-filter="${k}" aria-pressed="${this.filter === k}">${dot ? `<span class="dot ${k}"></span>` : ''}${label} <span class="n">${counts[k] || 0}</span></button>`;
      const cardFor = (d, lead = false) => {
        const arw = d.change > 0 ? '\u25b2' : d.change < 0 ? '\u25bc' : '\u25a0';
        const hide = this.filter !== 'all' && d.tag !== this.filter;
        const flag = FLAG[d.status];
        const lost = d.change < 0 && /^added\b/.test(d.change_label || '');
        const chg = lost ? String(d.change_display).replace(/^-/, '') : d.change_display;
        const chgLabel = lost ? d.change_label.replace(/^added/, 'lost') : d.change_label;
        return `<article class="card${lead ? ' lead' : ''}" ${hide ? 'hidden' : ''}>
          <div class="top"><span class="tag"><span class="dot ${esc(d.tag)}"></span>${TAGWORD[d.tag] || ''}</span>${flag ? `<span class="flag"><span class="pulse off" aria-hidden="true"></span>${flag[0]}</span>` : ''}</div><div class="lbl">${esc(d.label)}</div>
          <div class="num">${big(d.display)}</div>
          <div class="chg"><span class="arw" aria-hidden="true">${arw}</span> ${esc(chg)} <span style="color:var(--sub);font-weight:600">${esc(chgLabel)}</span></div>
          ${d.secondary ? `<div class="chg">${esc(d.secondary)}</div>` : ''}
          ${flag ? `<div class="flagnote">${flag[1]}</div>` : ''}
          <div class="not"><b>What this doesn\u2019t show</b>${esc(d.note)}</div>
          <div class="src">${esc(d.as_of_label)} \u00b7 <a href="${esc(d.source_url)}" target="_blank" rel="noopener">${esc(d.source)}</a></div>
        </article>`;
      };
      // Phones show one lead number per topic. Make sure the four leads include at least one
      // "Getting better" and one "Still bad", so the pairing shows on first view.
      const byTheme = THEMES.map((th) => th.ids.map((id) => items.find((d) => d.id === id)).filter(Boolean));
      const leads = byTheme.map((rows) => rows[0]);
      const ensure = (tag, keep) => {
        if (leads.some((d) => d && d.tag === tag)) return;
        const sole = (i) => leads[i] && leads[i].tag === keep && leads.filter((d) => d && d.tag === keep).length === 1;
        for (let i = 0; i < byTheme.length; i++) {
          const alt = byTheme[i].find((d) => d.tag === tag);
          if (alt && !sole(i)) { leads[i] = alt; return; }
        }
      };
      ensure('bad', 'better'); ensure('better', 'bad');
      const themes = THEMES.map((th, ti) => {
        const rows = byTheme[ti];
        const vis = rows.filter((d) => this.filter === 'all' || d.tag === this.filter);
        return rows.length ? `<div class="theme" ${vis.length ? '' : 'hidden'}><h3>${th.name}</h3><div class="grid">${rows.map((d) => cardFor(d, d === leads[ti])).join('')}</div></div>` : '';
      }).join('');
      return `
      <section id="now" class="${this.showAll ? '' : 'compact'}${this.filter === 'all' ? '' : ' filtered'}" aria-labelledby="bb-now"><div class="wrap">
        <p class="eyebrow"><i style="background:var(--see)"></i>Live numbers \u00b7 Where we are</p>
        <div class="head">
          <div>
            <h2 id="bb-now">Where we are, today</h2>
            <p class="sub" style="margin-top:10px;max-width:620px">${items.length || 'Seventeen'} numbers that tell you how ordinary life is going. They update on their own every weekday${asOf ? `, most recently ${esc(asOf)}` : ''}. Every one comes with what it doesn\u2019t show.</p>
          </div>
          <div class="chips" role="group" aria-label="Filter numbers">
            ${chip('all', 'All')}${chip('better', 'Getting better', true)}${chip('bad', 'Still bad', true)}${chip('neutral', 'Watching', true)}
          </div>
        </div>
        ${items.length ? `<div id="bb-themes">${themes}</div>
        <div class="morewrap"><button class="btn ghost" data-more aria-expanded="${this.showAll}" aria-controls="bb-themes">${this.showAll ? 'Show fewer' : `Show all ${items.length} numbers`}</button><span class="morenote">${this.showAll ? '' : `Showing one per topic, ${THEMES.length} of ${items.length}.`}</span></div>` : this.tickerState === 'loading' ? `<div class="empty" style="margin-top:28px">Loading the live numbers\u2026</div>` : `<div class="empty" style="margin-top:28px">The live numbers didn\u2019t load. Try refreshing, or see them on <a href="https://github.com/better-and-bad/ticker" target="_blank" rel="noopener">GitHub</a>.</div>`}
      </div></section>`;
    }

    chartSection() {
      const tabs = Object.entries(SERIES).map(([k, s]) => `<button class="chip" data-series="${k}" aria-pressed="${this.series === k}">${s.tab}</button>`).join('');
      return `
      <section id="chart" aria-labelledby="bb-chart"><div class="wrap">
        <p class="eyebrow"><i style="background:var(--see)"></i>See it \u00b7 How far we\u2019ve come</p>
        <h2 id="bb-chart">The best news you never hear</h2>
        <p class="lede" style="margin-top:14px">Zoom out and the world looks nothing like the headlines. Pulled live from the World Bank every time this page loads.</p>
        <div class="tabs" role="group" aria-label="Choose a chart">${tabs}</div>
        <figure class="chartbox" style="margin-left:0;margin-right:0">
          <div class="finding" id="finding">Loading the World Bank\u2019s latest\u2026</div>
          <div class="ctitle" id="ctitle"></div>
          <div id="svg"></div>
          <figcaption class="cfoot"><span id="csrc"></span><span>betterandbad.com</span></figcaption>
          <p class="caveat" id="caveat"></p>
        </figure>
        <p class="chartcta">One chart like this a week, with the story behind it and the fix. <button class="readon" data-act="subscribe">Subscribe, free \u2192</button></p>
      </div></section>`;
    }

    drawChart() {
      // No live data yet: draw the saved copy so the headline and the chart always match.
      const s = SERIES[this.series], c = this.wbCache[this.series] || { rows: s.snap, live: false, pending: true };
      const box = this.root.getElementById('svg'); if (!box) return;
      const rows = c.rows, first = rows[0], last = rows[rows.length - 1];
      const fmt = (v) => (s.unit === '%' ? v.toFixed(1) + '%' : s.unit === ' yrs' ? v.toFixed(1) + ' yrs' : v.toFixed(1));
      const narrow = (box.clientWidth || 1000) < 620;
      const W = narrow ? 600 : 1000, H = narrow ? 460 : 360, P = narrow ? { l: 64, r: 92, t: 30, b: 48 } : { l: 48, r: 92, t: 24, b: 36 };
      const xs = rows.map((r) => r[0]), ys = rows.map((r) => r[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs);
      let y0 = s.dir === 'up' ? Math.floor(Math.min(...ys) / 10) * 10 : 0, y1 = Math.ceil(Math.max(...ys) / 10) * 10;
      if (y1 === y0) y1 = y0 + 10;
      const truncated = y0 > 0; // a shaded area on a cut-off axis exaggerates the change
      const X = (x) => P.l + ((x - x0) / (x1 - x0)) * (W - P.l - P.r);
      const Y = (y) => H - P.b - ((y - y0) / (y1 - y0)) * (H - P.t - P.b);
      const path = rows.map((r, i) => `${i ? 'L' : 'M'}${X(r[0]).toFixed(1)},${Y(r[1]).toFixed(1)}`).join('');
      const area = `${path}L${X(last[0]).toFixed(1)},${Y(y0)}L${X(first[0]).toFixed(1)},${Y(y0)}Z`;
      const span = y1 - y0, step = [5, 10, 20, 25, 50].find((st) => span / st <= 5) || 100;
      y0 = Math.floor(y0 / step) * step; y1 = Math.ceil(Math.max(...ys) / step) * step;
      const ticksY = []; for (let t = y0; t <= y1 + 1e-9; t += step) ticksY.push(t);
      const ticksX = []; const xs10 = narrow ? 20 : 10; const dec = Math.ceil(x0 / xs10) * xs10; for (let x = dec; x <= x1; x += xs10) ticksX.push(x);
      const svg = `<svg class="chart${narrow ? ' narrow' : ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(s.label)}: ${fmt(first[1])} in ${first[0]}, ${fmt(last[1])} in ${last[0]}">
        ${ticksY.map((t) => `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(t)}" y2="${Y(t)}" stroke="#e8e0d0" stroke-width="1"/><text x="${P.l - 10}" y="${Y(t) + 4}" text-anchor="end">${Math.round(t)}${s.unit === '%' ? '%' : ''}</text>`).join('')}
        ${ticksX.map((t) => `<text x="${X(t)}" y="${H - 10}" text-anchor="middle">${t}</text>`).join('')}
        ${s.axis ? `<text x="4" y="${Math.max(12, P.t - 10)}" text-anchor="start" style="font-weight:800">${esc(s.axis)}</text>` : ''}
        ${truncated ? '' : `<path d="${area}" fill="rgba(16,185,129,.12)"/>`}
        <path d="${path}" fill="none" stroke="#10b981" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
        <g class="ends">
          <circle cx="${X(first[0])}" cy="${Y(first[1])}" r="6" fill="#f5f0e8" stroke="#1a1a1a" stroke-width="2.5"/>
          <text x="${X(first[0]) + 12}" y="${Y(first[1]) - 12}">${fmt(first[1])}</text>
          <circle cx="${X(last[0])}" cy="${Y(last[1])}" r="7" fill="#10b981" stroke="#1a1a1a" stroke-width="2.5"/>
          <text x="${X(last[0]) + 12}" y="${Y(last[1]) + 5}">${fmt(last[1])}</text>
        </g>
      </svg>`;
      box.innerHTML = svg;
      const verb = s.dir === 'down' ? (last[1] < first[1] ? 'fell' : 'rose') : (last[1] > first[1] ? 'rose' : 'fell');
      const ratio = s.dir === 'down' ? first[1] / last[1] : null;
      const part = { 2: 'half', 3: 'a third', 4: 'a quarter', 5: 'a fifth', 6: 'a sixth', 7: 'a seventh', 8: 'an eighth' }[Math.round(ratio)];
      const extra = this.series === 'poverty' && ratio > 1.5 && part ? ` That\u2019s about ${part} of the ${first[0]} share, while the world added billions of people.`
        : this.series === 'child' && ratio >= 2 ? ' The rate is less than half what it was.'
        : this.series === 'child' && ratio > 1.5 ? ' The rate is down by more than a third.'
        : this.series === 'life' ? ` That\u2019s about ${Math.round(last[1] - first[1])} more years a newborn can expect to live.` : '';
      const unitWords = s.unit === ' per 1,000' ? ' per 1,000 births' : '';
      this.root.getElementById('finding').innerHTML = `${esc(s.tab)} ${verb} from <strong>${fmt(first[1])}</strong>${unitWords} in ${first[0]} to <strong>${fmt(last[1])}</strong> in ${last[0]}.${esc(extra)}`;
      this.root.getElementById('ctitle').textContent = s.label;
      this.root.getElementById('csrc').innerHTML = `Source: <a href="https://data.worldbank.org/indicator/${s.ind}" target="_blank" rel="noopener">World Bank, ${s.ind}</a> \u00b7 ${c.live ? `live${c.updated ? `, updated by the World Bank ${esc(fmtDate(c.updated))}` : ''}` : c.pending ? 'saved copy, checking the World Bank for updates\u2026' : 'saved copy (live data didn\u2019t load)'}`;
      this.root.getElementById('caveat').innerHTML = `<b style="font-family:var(--sans);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--sub)">What this doesn\u2019t show \u00b7 </b>${esc(s.note)}`;
    }

    mapSection() {
      const lines = REGIONS.map((rg) => {
        const roads = ROADS.filter((r) => r.region === rg.id);
        return `<div class="line">
          <div><div class="rname">${rg.name}</div><div class="rblurb">${rg.blurb}</div></div>
          <div class="track">
            <span class="rail" aria-hidden="true"></span>
            <span class="start">Today</span>
            <div class="stops">${roads.map((r) => {
              const lv = r.live && this.ind(r.live);
              const per = lv && /^(Q\d \d{4}|\d{4})$/.test(lv.as_of_label || '') ? ` (${esc(lv.as_of_label)})` : '';
              return `<button class="stop" data-road="${r.id}" aria-expanded="${this.open === r.id}" aria-controls="bb-detail"><span class="o" aria-hidden="true"></span><span class="txt"><span class="nm">${esc(r.short)}</span>${lv ? `<span class="lv"><span class="livemark" aria-hidden="true"></span><span class="sr">Live: </span>${esc(lv.label)}: ${esc(lv.display)}${per}</span>` : `<span class="lv">${esc(r.stat.mini || r.stat.big)} <span class="lvsrc">\u00b7 ${esc(r.stat.src)}</span></span>`}</span></button>`;
            }).join('')}</div>
            <span class="end">Better</span>
          </div>
        </div>`;
      }).join('');
      return `
      <section id="roads" aria-labelledby="bb-roads"><div class="wrap">
        <p class="eyebrow"><i style="background:var(--fix)"></i>Fix it \u00b7 The roads to better</p>
        <h2 id="bb-roads">Ten roads from today to better</h2>
        <p class="lede" style="margin-top:14px">Each stop is one idea. Tap it for the problem, the evidence, the honest trade-off, and one thing you can do this week.</p>
        <div class="legend"><span><span class="legstop" aria-hidden="true"></span>a stop is one road (a policy idea)</span><span><span class="livemark" aria-hidden="true"></span>live numbers update on their own</span></div>
        <div class="mapbox">${lines}</div>
        <div id="bb-detail"></div>
      </div></section>`;
    }

    showRoad(id, scroll = true) {
      const i = ROADS.findIndex((r) => r.id === id); if (i < 0) return;
      const r = ROADS[i], rg = REGIONS.find((x) => x.id === r.region);
      this.open = id;
      this.root.querySelectorAll('.stop').forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.road === id)));
      const lv = r.live && this.ind(r.live);
      const prev = ROADS[(i - 1 + ROADS.length) % ROADS.length], next = ROADS[(i + 1) % ROADS.length];
      const box = this.root.getElementById('bb-detail');
      const line = this.root.querySelector(`.stop[data-road="${id}"]`);
      if (line) line.closest('.line').after(box);
      box.innerHTML = `<article class="detail" tabindex="-1" aria-labelledby="bb-dh">
        <div class="dtools">
          <button class="tool" data-act="share-road"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>Share this road</button>
          <button class="tool" data-act="close-road" aria-label="Close ${esc(r.short)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>Close</button>
        </div>
        <div>
          <div class="rg">${esc(rg.name)} \u00b7 Road ${i + 1} of ${ROADS.length}</div>
          <h3 id="bb-dh">${esc(r.title)}</h3>
          <p class="rd">${esc(r.road)}</p>
          <div class="block"><b>What the evidence says</b><ul class="ev">${r.evidence.map((e) => `<li>${esc(e.t)} <span class="s">\u2014 <a href="${esc(e.url)}" ${e.url.startsWith('#') ? '' : 'target="_blank" rel="noopener"'}>${esc(e.src)}</a></span></li>`).join('')}</ul></div>
          <div class="block"><b>The honest trade-off</b><p class="trade">${esc(r.tradeoff)}</p></div>
          ${r.post ? `<div class="block"><b>Jack\u2019s full take</b><a class="readon" href="${esc(r.post.url)}" target="_top">${esc(r.post.t)} \u2192</a>${r.more ? `<br><a class="readon" href="${esc(r.more.url)}" target="_top">${esc(r.more.t)} \u2192</a>` : ''}</div>` : ''}
        </div>
        <div class="facts">
          ${lv ? `<div class="fact"><div class="fk"><span class="pulse ${this.tickerState === 'live' ? '' : 'off'}"></span>${r.context ? 'Context \u00b7 live' : 'Live'} \u00b7 ${esc(lv.as_of_label)}</div><div class="fv">${big(lv.display)}</div><div class="ft">${esc(lv.label)}: ${esc(lv.change_display)} ${esc(lv.change_label)}${lv.secondary ? `. ${esc(lv.secondary)}` : ''}</div>${r.context ? `<p class="ctx">${esc(r.context)}</p>` : ''}<div class="fs"><a href="${esc(lv.source_url)}" target="_blank" rel="noopener">${esc(lv.source)}</a></div></div>` : ''}
          <div class="fact"><div class="fk"><span class="dot bad"></span>The problem in one number</div><div class="fv">${esc(r.stat.big)}</div><div class="ft">${esc(r.stat.text)}</div><div class="fs"><a href="${esc(r.stat.url)}" target="_blank" rel="noopener">${esc(r.stat.src)}</a></div></div>
          <div class="fact moveb"><div class="fk">Your move</div><p>${esc(r.move.t)}</p><a class="go" href="${esc(r.move.url)}" ${r.move.url.startsWith('#') ? 'data-jump="chart"' : 'target="_blank" rel="noopener"'}>${esc(r.move.label)} \u2192</a></div>
        </div>
        <nav class="pager" aria-label="More roads"><button data-road="${prev.id}">\u2190 ${esc(prev.short)}</button><button data-road="${next.id}">${esc(next.short)} \u2192</button></nav>
      </article>`;
      box.querySelectorAll('[data-road]').forEach((b) => b.addEventListener('click', () => this.showRoad(b.dataset.road)));
      box.querySelector('[data-act="close-road"]').addEventListener('click', () => this.closeRoad());
      box.querySelector('[data-act="share-road"]').addEventListener('click', () => this.share({ title: `${r.title}: better&bad`, text: r.road, url: `${PAGE_URL}?road=${r.id}` }));
      box.firstElementChild.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); this.closeRoad(); } });
      if (scroll) this.setRoadParam(id);
      box.querySelectorAll('[data-jump]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); this.jump(a.dataset.jump); }));
      if (scroll) { const el = box.firstElementChild; el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); el.focus({ preventScroll: true }); }
    }

    closeRoad() {
      const id = this.open; this.open = null;
      this.root.querySelectorAll('.stop').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      this.root.getElementById('bb-detail').innerHTML = '';
      this.setRoadParam(null);
      const stop = id && this.root.querySelector(`.stop[data-road="${id}"]`);
      if (stop) stop.focus();
    }

    // Keep ?road= in the address bar in step with the open road, so it can be bookmarked or copied.
    setRoadParam(id) {
      try {
        const u = new URL(location.href);
        if (id) u.searchParams.set('road', id); else u.searchParams.delete('road');
        history.replaceState(history.state, '', u.toString());
      } catch (e) { /* sandboxed frames can refuse; the share button still works */ }
    }

    async share(data) {
      try { if (navigator.share) { await navigator.share(data); return; } } catch (e) { return; }
      try { await navigator.clipboard.writeText(data.url); this.toast('Link copied'); } catch (e) { this.toast(data.url); }
    }

    moveSection() {
      return `
      <section id="move" aria-labelledby="bb-move"><div class="wrap">
        <p class="eyebrow"><i style="background:var(--fix)"></i>Your move</p>
        <h2 id="bb-move">Better doesn\u2019t happen by itself</h2>
        <p class="lede" style="margin-top:14px">Every line on this map got better because somebody pushed. Three ways to push.</p>
        <div class="subpanel">
          <div>
            <p class="k-in">Stay empirical</p>
            <h3>One topic a week: the chart, the story, and the fix.</h3>
            <p>Free, in your inbox.</p>
          </div>
          <div class="subgo"><button class="btn onink" data-act="subscribe">Subscribe</button></div>
        </div>
        <div class="also">
          <div class="alt">
            <h3>Share the map</h3>
            <p>Send it to the friend who thinks everything is getting worse, and the one who thinks nothing needs fixing.</p>
            <button class="btn ghost" data-act="share">Share this page</button>
          </div>
          <div class="alt">
            <h3>Talk to your reps</h3>
            <p>Pick one road. Email the person who represents you and ask where they stand. Short, specific and polite gets read. Several of these roads run through your statehouse, not Congress.</p>
            <p class="links"><a href="https://openstates.org/find_your_legislator/" target="_blank" rel="noopener">Find your state legislators \u2192</a><a href="https://www.congress.gov/members/find-your-member" target="_blank" rel="noopener">Find your member of Congress \u2192</a></p>
          </div>
        </div>
        <p class="how">How this works: the live numbers come from <a href="https://github.com/better-and-bad/ticker" target="_blank" rel="noopener">an open-source pipeline</a> that pulls BLS, BEA, Federal Reserve, Freddie Mac, EIA, University of Michigan, CDC and World Bank data every weekday, sanity-checks it, and publishes it. The charts load straight from the World Bank. Spot an error? Tell me on <a href="https://www.instagram.com/better_and_bad/" target="_blank" rel="noopener">Instagram</a> and I\u2019ll fix it.</p>
      </div></section>`;
    }

    jump(id) { const el = this.root.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

    bind() {
      const $$ = (s) => this.root.querySelectorAll(s);
      $$('[data-jump]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); this.jump(a.dataset.jump); }));
      $$('[data-more]').forEach((b) => b.addEventListener('click', () => {
        this.showAll = !this.showAll;
        const sec = this.root.getElementById('now'), n = sec.querySelectorAll('.card').length;
        sec.classList.toggle('compact', !this.showAll);
        b.setAttribute('aria-expanded', String(this.showAll));
        b.textContent = this.showAll ? 'Show fewer' : `Show all ${n} numbers`;
        sec.querySelector('.morenote').textContent = this.showAll ? '' : `Showing one per topic, ${THEMES.length} of ${n}.`;
        if (!this.showAll) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }));
      $$('[data-filter]').forEach((b) => b.addEventListener('click', () => {
        this.filter = b.dataset.filter;
        this.root.getElementById('now').classList.toggle('filtered', this.filter !== 'all');
        $$('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        $$('.theme').forEach((th) => {
          let any = false;
          th.querySelectorAll('.card').forEach((c) => {
            const tag = c.querySelector('.tag .dot').classList[1];
            const show = this.filter === 'all' || tag === this.filter; c.hidden = !show; any = any || show;
          });
          th.hidden = !any;
        });
      }));
      $$('[data-series]').forEach((b) => b.addEventListener('click', () => {
        this.series = b.dataset.series;
        $$('[data-series]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        this.drawChart();
        if (!this.wbCache[this.series]) this.loadSeries(this.series);
      }));
      $$('.stop').forEach((b) => b.addEventListener('click', () => {
        if (this.open === b.dataset.road) this.closeRoad();
        else this.showRoad(b.dataset.road);
      }));
      $$('[data-act="share"]').forEach((b) => b.addEventListener('click', () => this.share({ title: 'The Better Map \u2014 better&bad', text: 'Our world is better. And still bad. Here\u2019s the map to better:', url: PAGE_URL })));
      $$('[data-act="subscribe"]').forEach((b) => b.addEventListener('click', () => {
        const ev = new CustomEvent('bb-subscribe', { bubbles: true, composed: true, cancelable: true });
        this.dispatchEvent(ev);
        if (!this.hasAttribute('data-subscribe-wired')) window.open(SITE + '/#subscribe', '_top');
      }));
    }
  }

  if (!customElements.get('better-map')) customElements.define('better-map', BetterMap);

  // Same component, numbers only: the live-numbers library on the Explore page.
  class BBNumbers extends BetterMap { get view() { return 'numbers'; } }
  if (!customElements.get('bb-numbers')) customElements.define('bb-numbers', BBNumbers);
})();
