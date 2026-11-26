// Page rendering and hash routing for the Veloria statistics site.
// Each route is a real page reached by a link in the navigation; every
// control on a page (year selector, chart toggle, search, topic filter)
// re-renders that page from the dataset in data.js.
import { META, YEARS, SERIES, REGIONS, GDP_SECTORS, EMPLOYMENT_SECTORS, AGE_GROUPS, CPI_CATEGORIES, RELEASES, INDICATORS, KEY_FIGURES_2025, TRADE_2025, valueInYear } from './data.js';
import { drawLineChart, drawBarChart, drawDonut, drawHorizontalBars, PALETTE } from './charts.js';

const app = document.getElementById('app');

const NAV = [
  ['#/', 'Home'],
  ['#/demographics', 'Demographics'],
  ['#/economy', 'Economy'],
  ['#/employment', 'Employment'],
  ['#/education', 'Education'],
  ['#/health', 'Health'],
  ['#/prices', 'Prices'],
  ['#/explorer', 'Data explorer'],
];

function sourceNote(text) {
  return `<p class="source">${text || META.sourceLine}</p>`;
}

function yearOptions(selected) {
  return YEARS.map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('');
}

function yearSelector(id, selected, label) {
  return `<label class="control">${label} <select id="${id}" data-year-select>${yearOptions(selected)}</select></label>`;
}

function chartToggle(id, current) {
  return `<span class="control">Chart: <button type="button" data-chart-toggle="${id}" data-kind="line"${current === 'line' ? ' aria-pressed="true"' : ''}>Line</button> <button type="button" data-chart-toggle="${id}" data-kind="bar"${current === 'bar' ? ' aria-pressed="true"' : ''}>Bars</button></span>`;
}

function kpiCards() {
  return `<div class="kpi-grid">${KEY_FIGURES_2025.map((f) => `
    <article class="kpi"><p class="kpi-value">${f.value}</p><p class="kpi-label">${f.label}</p><p class="kpi-change">${f.change}</p></article>`).join('')}
  </div>`;
}

function releasesList() {
  return `<ul class="releases">${RELEASES.map((r) => `
    <li><time>${r.date}</time><strong>${r.title}</strong><span>${r.note}</span></li>`).join('')}
  </ul>`;
}

function regionsTable() {
  return `<table class="data-table"><thead><tr><th>Region</th><th>Capital</th><th>Population</th><th>Density (per km&sup2;)</th></tr></thead><tbody>
    ${REGIONS.map((r) => `<tr><td>${r.name}</td><td>${r.capital}</td><td>${r.population.toLocaleString('en-US')} thousand</td><td>${(r.population * 1000 / r.area).toFixed(1)}</td></tr>`).join('')}
  </tbody></table>`;
}

const state = { chartKind: {}, year: {} };

function homePage() {
  const kind = state.chartKind.gdp || 'line';
  app.innerHTML = `
  <section class="hero">
    <p class="eyebrow">Official statistics &middot; ${META.office}</p>
    <h1>Statistics for the ${META.country}</h1>
    <p class="lede">Population, prices, jobs, schools and hospitals &mdash; the official figures,
    published openly and updated as each release lands.</p>
    <p class="hero-links"><a class="btn" href="#/explorer">Search all indicators</a>
    <a class="btn btn-ghost" href="#/economy">See the economy</a></p>
  </section>
  ${kpiCards()}
  ${sourceNote()}
  <section class="panel">
    <div class="panel-head"><h2>GDP growth, 2015&ndash;2025</h2>${chartToggle('gdp', kind)}</div>
    <canvas id="chart-gdp" role="img" aria-label="Line chart of GDP growth from 2015 to 2025"></canvas>
    <p class="caption">Annual change in real GDP. The 2020 fall follows the pandemic year; growth
    rebounded to 9.9% in 2022. ${META.sourceLine} (National Accounts 2025).</p>
  </section>
  <div class="two-col">
    <section class="panel"><h2>Latest releases</h2>${releasesList()}</section>
    <section class="panel"><h2>Population by region, 2025</h2>${regionsTable()}${sourceNote('Source: Population Estimate 2025.')}</section>
  </div>`;
  const draw = () => {
    const c = document.getElementById('chart-gdp');
    if (!c) return;
    if ((state.chartKind.gdp || 'line') === 'bar') drawBarChart(c, YEARS, SERIES.gdpGrowth.values, { unit: '% per year' });
    else drawLineChart(c, YEARS, SERIES.gdpGrowth.values, { unit: '% per year' });
  };
  draw();
  return draw;
}

function demographicsPage() {
  const year = state.year.demographics || 2025;
  const pop = valueInYear('population', year);
  app.innerHTML = `
  <section class="page-head"><p class="eyebrow">People</p><h1>Demographics</h1>
  <p class="lede">How many people live in Veloria, where they live, and how the population is changing.</p></section>
  <div class="controls">${yearSelector('year-demographics', year, 'Show year')}</div>
  <div class="kpi-grid">
    <article class="kpi"><p class="kpi-value">${pop.toFixed(2)}m</p><p class="kpi-label">Population in ${year}</p><p class="kpi-change">Median age 36.4 years</p></article>
    <article class="kpi"><p class="kpi-value">${(pop / 8.42 * 100).toFixed(1)}%</p><p class="kpi-label">Share of the 2025 population</p><p class="kpi-change">Five regions, one capital</p></article>
  </div>
  ${sourceNote('Source: Population Estimate ' + year + '.')}
  <section class="panel"><h2>Population, 2015&ndash;2025</h2>
    <canvas id="chart-pop" role="img" aria-label="Line chart of population from 2015 to 2025"></canvas>
    <p class="caption">Resident population at 1 January each year, in millions.</p></section>
  <div class="two-col">
    <section class="panel"><h2>Age structure, 2025</h2>
      <canvas id="chart-age" role="img" aria-label="Bar chart of population share by age group"></canvas>
      <p class="caption">More than two in five Velorian residents are aged 25 to 54.</p></section>
    <section class="panel"><h2>Regions, 2025</h2>${regionsTable()}${sourceNote('Source: Population Estimate 2025.')}</section>
  </div>`;
  const draw = () => {
    drawLineChart(document.getElementById('chart-pop'), YEARS, SERIES.population.values, { unit: 'million people' });
    drawBarChart(document.getElementById('chart-age'), ['0–14', '15–24', '25–54', '55–64', '65+'], AGE_GROUPS.map((a) => a.share), { unit: '% of population' });
  };
  draw();
  return draw;
}

function economyPage() {
  const year = state.year.economy || 2025;
  const gdp = valueInYear('gdp', year);
  const growth = valueInYear('gdpGrowth', year);
  app.innerHTML = `
  <section class="page-head"><p class="eyebrow">Money and trade</p><h1>Economy</h1>
  <p class="lede">Output, growth and trade for the ${META.country}, in velar (VEL).</p></section>
  <div class="controls">${yearSelector('year-economy', year, 'Show year')}</div>
  <div class="kpi-grid">
    <article class="kpi"><p class="kpi-value">${gdp.toFixed(1)}bn VEL</p><p class="kpi-label">GDP in ${year}</p><p class="kpi-change">${(gdp / valueInYear('population', year) * 1000).toLocaleString('en-US', { maximumFractionDigits: 0 })} VEL per person</p></article>
    <article class="kpi"><p class="kpi-value">${growth > 0 ? '+' : ''}${growth.toFixed(1)}%</p><p class="kpi-label">GDP growth in ${year}</p><p class="kpi-change">Real terms, year on year</p></article>
    <article class="kpi"><p class="kpi-value">${TRADE_2025.surplus.toFixed(1)}bn VEL</p><p class="kpi-label">Trade surplus, 2025</p><p class="kpi-change">Exports ${TRADE_2025.exports}bn; imports ${TRADE_2025.imports}bn</p></article>
  </div>
  ${sourceNote()}
  <section class="panel"><h2>GDP, 2015&ndash;2025</h2>
    <canvas id="chart-gdp2" role="img" aria-label="Line chart of GDP from 2015 to 2025"></canvas>
    <p class="caption">Gross domestic product in billion velar, current prices.</p></section>
  <div class="two-col">
    <section class="panel"><h2>GDP by sector, 2025</h2>
      <canvas id="chart-sectors" role="img" aria-label="Donut chart of GDP by sector"></canvas>
      <ul class="legend">${GDP_SECTORS.map((s, i) => `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${s.name} &mdash; ${s.share}%</li>`).join('')}</ul></section>
    <section class="panel"><h2>Trade, 2025</h2>
      <table class="data-table"><thead><tr><th>Flow</th><th>Billion VEL</th></tr></thead><tbody>
      <tr><td>Exports of goods and services</td><td>${TRADE_2025.exports.toFixed(1)}</td></tr>
      <tr><td>Imports of goods and services</td><td>${TRADE_2025.imports.toFixed(1)}</td></tr>
      <tr><td><strong>Balance</strong></td><td><strong>+${TRADE_2025.surplus.toFixed(1)}</strong></td></tr>
      </tbody></table>${sourceNote('Source: Trade Statistics 2025.')}</section>
  </div>`;
  const draw = () => {
    drawLineChart(document.getElementById('chart-gdp2'), YEARS, SERIES.gdp.values, { unit: 'billion VEL' });
    drawDonut(document.getElementById('chart-sectors'), GDP_SECTORS, { centerLabel: '96.4bn', centerSub: 'VEL, 2025' });
  };
  draw();
  return draw;
}

function employmentPage() {
  const year = state.year.employment || 2025;
  const unemp = valueInYear('unemployment', year);
  app.innerHTML = `
  <section class="page-head"><p class="eyebrow">Work</p><h1>Employment</h1>
  <p class="lede">Who works, in which industries, and how many people are looking for work.</p></section>
  <div class="controls">${yearSelector('year-employment', year, 'Show year')}</div>
  <div class="kpi-grid">
    <article class="kpi"><p class="kpi-value">${unemp.toFixed(1)}%</p><p class="kpi-label">Unemployment in ${year}</p><p class="kpi-change">${unemp <= 4.5 ? 'Below the 2015 level of 6.8%' : 'Above the 2025 low of 4.1%'}</p></article>
    <article class="kpi"><p class="kpi-value">61%</p><p class="kpi-label">Employed in services, 2025</p><p class="kpi-change">Industry 24%, agriculture 15%</p></article>
  </div>
  ${sourceNote('Source: Labour Force Survey ' + year + '.')}
  <section class="panel"><h2>Unemployment rate, 2015&ndash;2025</h2>
    <canvas id="chart-unemp" role="img" aria-label="Line chart of unemployment from 2015 to 2025"></canvas>
    <p class="caption">Unemployed people as a share of the labour force. The 2020 spike follows the pandemic year.</p></section>
  <section class="panel"><h2>Employment by sector, 2025</h2>
    <canvas id="chart-empsec" role="img" aria-label="Bar chart of employment share by sector"></canvas>
    <p class="caption">Share of all employed people working in each sector.</p></section>`;
  const draw = () => {
    drawLineChart(document.getElementById('chart-unemp'), YEARS, SERIES.unemployment.values, { unit: '% of labour force' });
    drawBarChart(document.getElementById('chart-empsec'), EMPLOYMENT_SECTORS.map((s) => s.name), EMPLOYMENT_SECTORS.map((s) => s.share), { unit: '% of employed' });
  };
  draw();
  return draw;
}

function educationPage() {
  app.innerHTML = `
  <section class="page-head"><p class="eyebrow">Learning</p><h1>Education</h1>
  <p class="lede">Enrolment, literacy and attainment from primary school to university.</p></section>
  <div class="kpi-grid">
    <article class="kpi"><p class="kpi-value">99.1%</p><p class="kpi-label">Primary enrolment, 2025</p><p class="kpi-change">Net enrolment rate</p></article>
    <article class="kpi"><p class="kpi-value">94.3%</p><p class="kpi-label">Secondary enrolment, 2025</p><p class="kpi-change">Net enrolment rate</p></article>
    <article class="kpi"><p class="kpi-value">58.7%</p><p class="kpi-label">Tertiary enrolment, 2025</p><p class="kpi-change">Gross enrolment ratio</p></article>
    <article class="kpi"><p class="kpi-value">98.2%</p><p class="kpi-label">Adult literacy, 2025</p><p class="kpi-change">Aged 15 and over</p></article>
  </div>
  ${sourceNote('Source: Education Survey 2025.')}
  <section class="panel"><h2>Adult literacy, 2015&ndash;2025</h2>
    <canvas id="chart-lit" role="img" aria-label="Line chart of adult literacy from 2015 to 2025"></canvas>
    <p class="caption">Literate adults as a share of everyone aged 15 and over.</p></section>`;
  const draw = () => {
    drawLineChart(document.getElementById('chart-lit'), YEARS, SERIES.literacy.values, { unit: '% of adults' });
  };
  draw();
  return draw;
}

function healthPage() {
  app.innerHTML = `
  <section class="page-head"><p class="eyebrow">Wellbeing</p><h1>Health</h1>
  <p class="lede">How long people live, and the care available to them.</p></section>
  <div class="kpi-grid">
    <article class="kpi"><p class="kpi-value">78.9 yrs</p><p class="kpi-label">Life expectancy, 2025</p><p class="kpi-change">76.4 years in 2015</p></article>
    <article class="kpi"><p class="kpi-value">4.6</p><p class="kpi-label">Infant deaths per 1,000 live births</p><p class="kpi-change">6.9 in 2015</p></article>
    <article class="kpi"><p class="kpi-value">4.2</p><p class="kpi-label">Hospital beds per 1,000 people</p><p class="kpi-change">3.1 physicians per 1,000 people</p></article>
  </div>
  ${sourceNote('Source: Vital Statistics 2025; Health Facilities Register 2025.')}
  <section class="panel"><h2>Life expectancy, 2015&ndash;2025</h2>
    <canvas id="chart-life" role="img" aria-label="Line chart of life expectancy from 2015 to 2025"></canvas>
    <p class="caption">Life expectancy at birth, in years. The 2020 dip follows the pandemic year.</p></section>`;
  const draw = () => {
    drawLineChart(document.getElementById('chart-life'), YEARS, SERIES.lifeExpectancy.values, { unit: 'years' });
  };
  draw();
  return draw;
}

function pricesPage() {
  const year = state.year.prices || 2025;
  const cpi = valueInYear('inflation', year);
  app.innerHTML = `
  <section class="page-head"><p class="eyebrow">Cost of living</p><h1>Prices</h1>
  <p class="lede">Consumer prices: what got more expensive, and by how much.</p></section>
  <div class="controls">${yearSelector('year-prices', year, 'Show year')}</div>
  <div class="kpi-grid">
    <article class="kpi"><p class="kpi-value">${cpi.toFixed(1)}%</p><p class="kpi-label">Inflation in ${year}</p><p class="kpi-change">Consumer Price Index, year on year</p></article>
    <article class="kpi"><p class="kpi-value">3.4%</p><p class="kpi-label">Food prices, 2025</p><p class="kpi-change">Fastest-rising group</p></article>
  </div>
  ${sourceNote('Source: Consumer Price Index ' + year + '.')}
  <section class="panel"><h2>Inflation, 2015&ndash;2025</h2>
    <canvas id="chart-cpi" role="img" aria-label="Line chart of inflation from 2015 to 2025"></canvas>
    <p class="caption">Annual change in the Consumer Price Index. The 2022 peak of 6.4% followed the energy shock.</p></section>
  <section class="panel"><h2>Price rises by group, 2025</h2>
    <canvas id="chart-cpig" role="img" aria-label="Horizontal bar chart of price rises by spending group"></canvas>
    <p class="caption">Annual change in each spending group of the CPI basket, 2025.</p></section>`;
  const draw = () => {
    drawLineChart(document.getElementById('chart-cpi'), YEARS, SERIES.inflation.values, { unit: '% per year' });
    drawHorizontalBars(document.getElementById('chart-cpig'), CPI_CATEGORIES.map((c) => ({ name: c.name, value: c.change })), { unitSuffix: '%' });
  };
  draw();
  return draw;
}

function explorerPage() {
  const topics = ['All topics', ...new Set(INDICATORS.map((i) => i.topic))];
  app.innerHTML = `
  <section class="page-head"><p class="eyebrow">Find a figure</p><h1>Data explorer</h1>
  <p class="lede">Search every headline indicator, or filter by topic.</p></section>
  <div class="controls">
    <label class="control">Search <input id="explorer-search" type="search" placeholder="Try &ldquo;inflation&rdquo; or &ldquo;literacy&rdquo;" autocomplete="off"></label>
    <label class="control">Topic <select id="explorer-topic">${topics.map((t) => `<option>${t}</option>`).join('')}</select></label>
  </div>
  <section class="panel"><p id="explorer-count" class="caption"></p>
  <table class="data-table"><thead><tr><th>Indicator</th><th>Topic</th><th>Year</th><th>Value</th><th>Source</th></tr></thead>
  <tbody id="explorer-body"></tbody></table></section>
  ${sourceNote()}`;
  const body = document.getElementById('explorer-body');
  const count = document.getElementById('explorer-count');
  const applyFilter = () => {
    const q = document.getElementById('explorer-search').value.trim().toLowerCase();
    const topic = document.getElementById('explorer-topic').value;
    const rows = INDICATORS.filter((i) => (topic === 'All topics' || i.topic === topic) && (!q || i.name.toLowerCase().includes(q)));
    body.innerHTML = rows.map((i) => `<tr><td>${i.name}</td><td>${i.topic}</td><td>${i.year}</td><td><strong>${i.value}</strong></td><td>${i.source}</td></tr>`).join('') || '<tr><td colspan="5">No indicator matches that search.</td></tr>';
    count.textContent = rows.length + ' indicator' + (rows.length === 1 ? '' : 's') + ' shown.';
  };
  document.getElementById('explorer-search').addEventListener('input', applyFilter);
  document.getElementById('explorer-topic').addEventListener('change', applyFilter);
  applyFilter();
  return null;
}

function aboutPage() {
  app.innerHTML = `
  <section class="page-head"><p class="eyebrow">About this site</p><h1>How the figures are made</h1>
  <p class="lede">The ${META.office} publishes Veloria's official statistics independently of government,
  under the Statistics Act of 2019.</p></section>
  <section class="panel"><h2>Sources and methods</h2>
  <ul class="method-list">
    <li><strong>Population:</strong> annual mid-year estimates from the civil register, births, deaths and migration records.</li>
    <li><strong>National accounts:</strong> GDP compiled from business surveys, tax records and government accounts, in current prices.</li>
    <li><strong>Prices:</strong> the Consumer Price Index tracks a fixed basket of 412 goods and services priced monthly in 28 towns.</li>
    <li><strong>Labour force:</strong> a quarterly survey of 12,000 households; unemployment follows the international standard definition.</li>
    <li><strong>Education and health:</strong> administrative records from schools, universities, hospitals and clinics.</li>
  </ul>
  <p>Figures are revised when better data arrives; each release notes what changed. Nothing on this site is fetched
  from anywhere else: every number, chart and page is part of the site itself, so it works offline.</p>
  ${sourceNote('Last updated ' + META.lastUpdated + '.')}</section>`;
  return null;
}

const ROUTES = {
  '/': homePage,
  '/demographics': demographicsPage,
  '/economy': economyPage,
  '/employment': employmentPage,
  '/education': educationPage,
  '/health': healthPage,
  '/prices': pricesPage,
  '/explorer': explorerPage,
  '/about': aboutPage,
};

export function navHtml(current) {
  return NAV.map(([href, label]) => {
    const path = href.slice(1) || '/';
    return `<a href="${href}"${path === current ? ' aria-current="page"' : ''}>${label}</a>`;
  }).join('') + `<a href="#/about">About</a>`;
}

export function renderRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1) || '/';
  const page = ROUTES[path] || homePage;
  const draw = page();
  document.querySelectorAll('nav a').forEach((a) => {
    a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + path);
  });
  return draw;
}

export function bindControls(onRedraw) {
  app.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-year-select]');
    if (sel) {
      const key = sel.id.replace('year-', '');
      state.year[key] = Number(sel.value);
      onRedraw();
      return;
    }
  });
  app.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-chart-toggle]');
    if (btn) {
      state.chartKind[btn.dataset.chartToggle] = btn.dataset.kind;
      onRedraw();
    }
  });
}
