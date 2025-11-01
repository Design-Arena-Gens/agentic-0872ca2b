import { NextResponse } from 'next/server';

const MOCK_TRENDS = [
  'Oversized hoodies with minimal branding',
  'Baggy cargo pants with utility pockets',
  'Vintage-wash graphic tees',
  'Neutral earth tones (beige, olive, brown)',
  'Y2K inspired accessories and details',
  'Layered streetwear aesthetics',
  'Wide-leg denim with distressed details',
  'Bold typography and statement pieces',
  'Monochrome color blocking',
  'Tech wear influences with buckles',
  'Retro sports jersey styles',
  'Sustainable and recycled materials',
];

// Social media trend patterns
const TREND_PATTERNS = {
  colors: ['black', 'beige', 'olive green', 'brown', 'cream', 'gray', 'navy'],
  styles: ['oversized', 'baggy', 'fitted', 'cropped', 'layered', 'vintage-wash'],
  items: ['hoodie', 'cargo pants', 'graphic tee', 'bomber jacket', 'track pants', 'denim'],
  details: ['minimal graphics', 'bold typography', 'distressed', 'utility pockets', 'buckles', 'zip details'],
};

function generateTrendInsights(): string[] {
  const insights: string[] = [];

  // Mix and match trend components
  for (let i = 0; i < 6; i++) {
    const style = TREND_PATTERNS.styles[Math.floor(Math.random() * TREND_PATTERNS.styles.length)];
    const item = TREND_PATTERNS.items[Math.floor(Math.random() * TREND_PATTERNS.items.length)];
    const detail = TREND_PATTERNS.details[Math.floor(Math.random() * TREND_PATTERNS.details.length)];
    const color = TREND_PATTERNS.colors[Math.floor(Math.random() * TREND_PATTERNS.colors.length)];

    if (Math.random() > 0.5) {
      insights.push(`${style} ${item} with ${detail}`);
    } else {
      insights.push(`${color} ${item} in ${style} fit`);
    }
  }

  return insights;
}

export async function POST() {
  try {
    // Simulate trend analysis delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Generate fresh trend insights based on patterns
    const trends = generateTrendInsights();

    // Add some consistent trending items
    trends.push('Sustainable materials focus');
    trends.push('Retro sports aesthetics');

    return NextResponse.json({
      success: true,
      trends,
      sources: ['Instagram Fashion', 'TikTok Style', 'Street Style Analysis'],
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error analyzing trends:', error);
    return NextResponse.json(
      {
        success: false,
        trends: MOCK_TRENDS.slice(0, 8),
        error: 'Using fallback trends',
      },
      { status: 200 }
    );
  }
}
