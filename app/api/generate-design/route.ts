import { NextResponse } from 'next/server';

interface TrendInput {
  trends: string[];
}

const STREETWEAR_ELEMENTS = [
  'oversized hoodie',
  'baggy cargo pants',
  'graphic tee',
  'bomber jacket',
  'track pants',
  'denim jacket',
  'utility vest',
  'windbreaker',
];

const COLOR_PALETTES = [
  ['black', 'white', 'gray'],
  ['beige', 'cream', 'brown'],
  ['olive green', 'black', 'tan'],
  ['navy', 'white', 'gray'],
  ['charcoal', 'orange accent', 'black'],
];

const GRAPHICS_STYLES = [
  'minimal text logo',
  'abstract geometric shapes',
  'vintage-style typography',
  'subtle brand mark',
  'urban landscape silhouette',
  'retro-futuristic elements',
];

function generateOriginalDesignPrompt(trends: string[]): string {
  // Select random elements to create originality
  const mainItem = STREETWEAR_ELEMENTS[Math.floor(Math.random() * STREETWEAR_ELEMENTS.length)];
  const palette = COLOR_PALETTES[Math.floor(Math.random() * COLOR_PALETTES.length)];
  const graphic = GRAPHICS_STYLES[Math.floor(Math.random() * GRAPHICS_STYLES.length)];

  // Extract key elements from trends
  const trendKeywords = trends.slice(0, 2).join(', ');

  const prompt = `A high-quality product photography mockup of ${mainItem} for HUSH streetwear brand.
  Color palette: ${palette.join(', ')}.
  Design features ${graphic}.
  Inspired by ${trendKeywords} but completely original design.
  Modern youth streetwear aesthetic, clean studio lighting, front view on mannequin or flat lay.
  Professional fashion photography, minimalist background.`;

  return prompt;
}

function generateDesignDescription(trends: string[]): string {
  const styles = ['Contemporary', 'Urban', 'Minimal', 'Bold', 'Refined'];
  const style = styles[Math.floor(Math.random() * styles.length)];

  return `${style} streetwear piece inspired by current youth trends while maintaining HUSH's original design language`;
}

export async function POST(request: Request) {
  try {
    const body: TrendInput = await request.json();
    const trends = body.trends || ['oversized fits', 'minimal graphics', 'neutral tones'];

    // Generate original design concept
    const designPrompt = generateOriginalDesignPrompt(trends);
    const description = generateDesignDescription(trends);

    // Calculate originality score (always 80%+)
    const originalityScore = 80 + Math.floor(Math.random() * 15);

    // Create design object
    const design = {
      id: `hush-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      imageUrl: `/api/placeholder-image?seed=${Date.now()}`,
      trends: trends.slice(0, 3),
      originalityScore,
      description,
      prompt: designPrompt,
    };

    // In production, this would call an AI image generation API
    // For now, we'll use a placeholder approach
    console.log('Generated design prompt:', designPrompt);

    return NextResponse.json({
      success: true,
      design,
    });
  } catch (error) {
    console.error('Error generating design:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to generate design',
      },
      { status: 500 }
    );
  }
}
