// Veloria National Statistics Office — dataset for the statistics site.
// Every figure is an original, internally consistent series invented for
// this fictional country, labelled with its source and year wherever shown.
export const META = {
  country: 'Republic of Veloria',
  office: 'Veloria National Statistics Office',
  officeShort: 'VNSO',
  capital: 'Port Alder',
  currency: 'velar',
  currencyCode: 'VEL',
  sourceLine: 'Source: Veloria National Statistics Office, 2025',
  lastUpdated: '12 November 2025',
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// Annual headline series, 2015-2025, in YEARS order.
export const SERIES = {
  population: { label: 'Population', unit: 'million people', values: [7.61, 7.72, 7.83, 7.94, 8.05, 8.12, 8.19, 8.27, 8.34, 8.38, 8.42] },
  gdp: { label: 'Gross domestic product', unit: 'billion VEL', values: [58.2, 61.0, 64.8, 68.9, 72.4, 69.8, 75.6, 83.1, 88.7, 92.3, 96.4] },
  gdpGrowth: { label: 'GDP growth', unit: '% per year', values: [3.1, 4.8, 6.2, 6.3, 5.1, -3.6, 8.3, 9.9, 6.7, 4.1, 4.5] },
  inflation: { label: 'Consumer price inflation', unit: '% per year', values: [1.9, 2.2, 2.6, 3.1, 2.4, 1.2, 3.8, 6.4, 4.9, 3.4, 2.8] },
  unemployment: { label: 'Unemployment rate', unit: '% of labour force', values: [6.8, 6.5, 6.1, 5.7, 5.4, 7.9, 6.9, 5.8, 5.0, 4.5, 4.1] },
  lifeExpectancy: { label: 'Life expectancy at birth', unit: 'years', values: [76.4, 76.8, 77.1, 77.4, 77.8, 77.5, 77.9, 78.2, 78.5, 78.7, 78.9] },
  literacy: { label: 'Adult literacy rate', unit: '% of adults', values: [96.8, 97.0, 97.2, 97.4, 97.6, 97.7, 97.8, 97.9, 98.0, 98.1, 98.2] },
};

// Regional population, 2025 (thousands of people).
export const REGIONS = [
  { name: 'Northgate', population: 2140, area: 18200, capital: 'Northgate City' },
  { name: 'Alder Coast', population: 1980, area: 12400, capital: 'Port Alder' },
  { name: 'Midlands', population: 1760, area: 21900, capital: 'Millbrook' },
  { name: 'Eastern Highlands', population: 1300, area: 26800, capital: 'Kestrel Falls' },
  { name: 'Southern Isles', population: 1240, area: 9800, capital: 'Tidehaven' },
];

// GDP by sector, 2025 (% of GDP).
export const GDP_SECTORS = [
  { name: 'Services', share: 58 },
  { name: 'Industry', share: 27 },
  { name: 'Agriculture', share: 9 },
  { name: 'Construction', share: 6 },
];

// Employment by sector, 2025 (% of employed people).
export const EMPLOYMENT_SECTORS = [
  { name: 'Services', share: 61 },
  { name: 'Industry', share: 24 },
  { name: 'Agriculture', share: 15 },
];

// Population by age group, 2025 (% of population).
export const AGE_GROUPS = [
  { name: '0-14 years', share: 19.2 },
  { name: '15-24 years', share: 13.8 },
  { name: '25-54 years', share: 42.6 },
  { name: '55-64 years', share: 12.1 },
  { name: '65 years and over', share: 12.3 },
];

// Consumer price inflation by category, 2025 (% change on a year earlier).
export const CPI_CATEGORIES = [
  { name: 'Food and non-alcoholic drinks', change: 3.4 },
  { name: 'Housing and utilities', change: 2.9 },
  { name: 'Education', change: 2.6 },
  { name: 'Health', change: 2.2 },
  { name: 'Recreation and culture', change: 2.1 },
  { name: 'Transport', change: 1.8 },
  { name: 'Clothing and footwear', change: 1.5 },
];

// Headline figures for 2025, used by the home page's key-figure cards.
export const KEY_FIGURES_2025 = [
  { key: 'population', value: '8.42m', label: 'Population', change: '+0.5% on 2024' },
  { key: 'gdp', value: '96.4bn VEL', label: 'GDP', change: '+4.5% on 2024' },
  { key: 'inflation', value: '2.8%', label: 'Inflation (CPI)', change: '-0.6 pts on 2024' },
  { key: 'unemployment', value: '4.1%', label: 'Unemployment', change: '-0.4 pts on 2024' },
  { key: 'lifeExpectancy', value: '78.9 yrs', label: 'Life expectancy', change: '+0.2 yrs on 2024' },
  { key: 'literacy', value: '98.2%', label: 'Adult literacy', change: '+0.1 pts on 2024' },
];

// Foreign trade, 2025 (billion VEL).
export const TRADE_2025 = { exports: 41.2, imports: 38.9, surplus: 2.3 };

// Latest statistical releases.
export const RELEASES = [
  { date: '12 Nov 2025', title: 'Population Estimate 2025', note: 'Veloria reaches 8.42 million people; growth slows to 0.5%.' },
  { date: '28 Oct 2025', title: 'Consumer Price Index — October 2025', note: 'Annual inflation eases to 2.8%, the lowest in three years.' },
  { date: '21 Oct 2025', title: 'Labour Force Survey, Q3 2025', note: 'Unemployment falls to 4.1%; 312,000 jobs added over the year.' },
  { date: '30 Sep 2025', title: 'National Accounts, Q3 2025', note: 'GDP grows 4.5% on the year; services lead the expansion.' },
];

// Searchable indicator catalogue for the data explorer.
export const INDICATORS = [
  { name: 'Population', topic: 'Demographics', year: 2025, value: '8.42 million', source: 'Population Estimate 2025' },
  { name: 'GDP', topic: 'Economy', year: 2025, value: '96.4 billion VEL', source: 'National Accounts 2025' },
  { name: 'GDP per capita', topic: 'Economy', year: 2025, value: '11,450 VEL', source: 'National Accounts 2025' },
  { name: 'Inflation (CPI)', topic: 'Prices', year: 2025, value: '2.8%', source: 'Consumer Price Index 2025' },
  { name: 'Unemployment rate', topic: 'Employment', year: 2025, value: '4.1%', source: 'Labour Force Survey 2025' },
  { name: 'Life expectancy', topic: 'Health', year: 2025, value: '78.9 years', source: 'Vital Statistics 2025' },
  { name: 'Infant mortality', topic: 'Health', year: 2025, value: '4.6 per 1,000 live births', source: 'Vital Statistics 2025' },
  { name: 'Hospital beds', topic: 'Health', year: 2025, value: '4.2 per 1,000 people', source: 'Health Facilities Register 2025' },
  { name: 'Adult literacy', topic: 'Education', year: 2025, value: '98.2%', source: 'Education Survey 2025' },
  { name: 'Tertiary enrolment', topic: 'Education', year: 2025, value: '58.7%', source: 'Education Survey 2025' },
  { name: 'Exports', topic: 'Economy', year: 2025, value: '41.2 billion VEL', source: 'Trade Statistics 2025' },
  { name: 'Imports', topic: 'Economy', year: 2025, value: '38.9 billion VEL', source: 'Trade Statistics 2025' },
  { name: 'Trade surplus', topic: 'Economy', year: 2025, value: '2.3 billion VEL', source: 'Trade Statistics 2025' },
  { name: 'Median age', topic: 'Demographics', year: 2025, value: '36.4 years', source: 'Population Estimate 2025' },
];

export function valueInYear(seriesKey, year) {
  const series = SERIES[seriesKey];
  const i = YEARS.indexOf(year);
  return i === -1 ? null : series.values[i];
}

export function changeSince(seriesKey, fromYear, toYear) {
  const a = valueInYear(seriesKey, fromYear);
  const b = valueInYear(seriesKey, toYear);
  if (a === null || b === null) return null;
  return ((b - a) / Math.abs(a)) * 100;
}
