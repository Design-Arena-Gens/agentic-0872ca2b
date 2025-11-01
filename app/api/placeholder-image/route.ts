import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const seed = searchParams.get('seed') || 'default';

  // Generate SVG placeholder with HUSH branding
  const colors = ['#0a0a0a', '#1a1a1a', '#ff6b35', '#2a2a2a'];
  const color = colors[parseInt(seed) % colors.length];

  const svg = `
    <svg width="800" height="800" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#1a1a1a;stop-opacity:1" />
          <stop offset="100%" style="stop-color:${color};stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill="url(#grad)"/>
      <text x="400" y="350" font-family="Arial, sans-serif" font-size="120" font-weight="bold" fill="#ffffff" text-anchor="middle" opacity="0.3">HUSH</text>
      <text x="400" y="420" font-family="Arial, sans-serif" font-size="24" fill="#ffffff" text-anchor="middle" opacity="0.5">STREETWEAR</text>
      <text x="400" y="500" font-family="Arial, sans-serif" font-size="18" fill="#ff6b35" text-anchor="middle">AI GENERATED DESIGN</text>
      <circle cx="400" cy="600" r="80" fill="none" stroke="#ff6b35" stroke-width="2" opacity="0.3"/>
      <rect x="300" y="640" width="200" height="80" rx="10" fill="#ff6b35" opacity="0.8"/>
      <text x="400" y="690" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#ffffff" text-anchor="middle">CONCEPT</text>
    </svg>
  `;

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'no-cache',
    },
  });
}
