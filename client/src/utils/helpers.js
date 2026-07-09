export const POPULAR_COMPANIES = [
  { name: 'Apple Inc.', ticker: 'AAPL', sector: 'Technology' },
  { name: 'Alphabet Inc.', ticker: 'GOOGL', sector: 'Technology' },
  { name: 'Microsoft Corp.', ticker: 'MSFT', sector: 'Technology' },
  { name: 'Amazon.com Inc.', ticker: 'AMZN', sector: 'Consumer' },
  { name: 'Tesla Inc.', ticker: 'TSLA', sector: 'Automotive' },
  { name: 'NVIDIA Corp.', ticker: 'NVDA', sector: 'Technology' },
  { name: 'Meta Platforms', ticker: 'META', sector: 'Technology' },
  { name: 'Netflix Inc.', ticker: 'NFLX', sector: 'Entertainment' },
];

export const CHART_RANGES = [
  { label: '1D', value: '1D' },
  { label: '1W', value: '1W' },
  { label: '1M', value: '1M' },
  { label: '6M', value: '6M' },
  { label: '1Y', value: '1Y' },
  { label: '5Y', value: '5Y' },
];

export const formatCurrency = (value, currency = 'USD') => {
  if (value == null || isNaN(value)) return 'N/A';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(value);
};

export const formatNumber = (value) => {
  if (value == null || isNaN(value)) return 'N/A';
  if (value >= 1e12) return `${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `${(value / 1e6).toFixed(2)}M`;
  return value.toLocaleString();
};

export const formatPercent = (value) => {
  if (value == null || isNaN(value)) return 'N/A';
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
};

export const formatDivYield = (value) => {
  if (value == null || isNaN(value)) return 'N/A';
  const pct = value < 0.15 ? value * 100 : value;
  return `${pct.toFixed(2)}%`;
};

export const getRatingColor = (rating) => {
  const r = rating?.toLowerCase();
  if (r === 'buy') return 'text-green-600 bg-green-50 dark:bg-green-900/30 dark:text-green-400';
  if (r === 'sell') return 'text-red-600 bg-red-50 dark:bg-red-900/30 dark:text-red-400';
  return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/30 dark:text-yellow-400';
};

export const downloadReportPDF = async (report, company, ticker) => {
  const { default: jsPDF } = await import('jspdf');
  const doc = new jsPDF();
  const margin = 20;
  let y = margin;
  const lineHeight = 7;
  const pageWidth = doc.internal.pageSize.getWidth();

  const addText = (text, fontSize = 11, isBold = false) => {
    doc.setFontSize(fontSize);
    doc.setFont('helvetica', isBold ? 'bold' : 'normal');
    const lines = doc.splitTextToSize(text || '', pageWidth - margin * 2);
    lines.forEach((line) => {
      if (y > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin, y);
      y += lineHeight;
    });
    y += 3;
  };

  doc.setFillColor(79, 70, 229);
  doc.rect(0, 0, pageWidth, 40, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.text('Investment Research Report', margin, 25);
  doc.setFontSize(12);
  doc.text(`${company} (${ticker || 'N/A'})`, margin, 35);
  doc.setTextColor(0, 0, 0);
  y = 55;

  const sections = [
    ['Company Overview', report.companyOverview],
    ['Business Model', report.businessModel],
    ['Financial Summary', report.financialSummary],
    ['Revenue Growth', report.revenueGrowth],
    ['Profitability', report.profitability],
    ['Competitors', report.competitors?.join(', ')],
    ['Risk Factors', report.riskFactors?.join('\n• ')],
    ['Investment Recommendation', `${report.investmentRecommendation?.rating} - ${report.investmentRecommendation?.reasoning}`],
    ['Conclusion', report.conclusion],
  ];

  sections.forEach(([title, content]) => {
    addText(title, 14, true);
    addText(content ? (title === 'Risk Factors' ? '• ' + content : content) : 'N/A');
  });

  doc.save(`${ticker || company}-research-report.pdf`);
};
