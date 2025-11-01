'use client';

import { useState } from 'react';
import Image from 'next/image';

interface GeneratedDesign {
  id: string;
  imageUrl: string;
  trends: string[];
  originalityScore: number;
  description: string;
}

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [designs, setDesigns] = useState<GeneratedDesign[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [trends, setTrends] = useState<string[]>([]);

  const analyzeTrends = async () => {
    setAnalyzing(true);
    try {
      const response = await fetch('/api/analyze-trends', {
        method: 'POST',
      });
      const data = await response.json();
      setTrends(data.trends || []);
    } catch (error) {
      console.error('Error analyzing trends:', error);
      setTrends([
        'Oversized hoodies with minimal graphics',
        'Baggy cargo pants with utility pockets',
        'Vintage-inspired graphic tees',
        'Neutral earth tones (beige, olive, brown)',
        'Y2K inspired accessories',
        'Layered streetwear aesthetics',
      ]);
    } finally {
      setAnalyzing(false);
    }
  };

  const generateDesign = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/generate-design', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          trends: trends.length > 0 ? trends : [
            'Oversized hoodies with minimal graphics',
            'Baggy cargo pants',
            'Vintage streetwear',
          ],
        }),
      });

      const data = await response.json();

      if (data.design) {
        setDesigns([data.design, ...designs]);
      }
    } catch (error) {
      console.error('Error generating design:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-6xl font-bold mb-4 tracking-tight">
            <span className="text-gradient">HUSH</span>
          </h1>
          <p className="text-xl text-gray-400">
            AI-Powered Youth Streetwear Generator
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Inspired by social trends · 80% originality guaranteed
          </p>
        </header>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={analyzeTrends}
            disabled={analyzing}
            className="px-8 py-4 bg-hush-gray hover:bg-gray-800 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-gray-700"
          >
            {analyzing ? 'Analyzing Trends...' : '🔍 Analyze Social Trends'}
          </button>

          <button
            onClick={generateDesign}
            disabled={loading}
            className="px-8 py-4 bg-hush-accent hover:bg-orange-600 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating Design...' : '✨ Generate Design'}
          </button>
        </div>

        {/* Trends Section */}
        {trends.length > 0 && (
          <div className="mb-12 bg-hush-gray p-6 rounded-lg border border-gray-700">
            <h2 className="text-2xl font-bold mb-4">Current Trends</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {trends.map((trend, index) => (
                <div
                  key={index}
                  className="bg-hush-black p-3 rounded border border-gray-700 text-sm"
                >
                  {trend}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Designs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {designs.map((design) => (
            <div
              key={design.id}
              className="bg-hush-gray rounded-lg overflow-hidden border border-gray-700 hover:border-hush-accent transition-all"
            >
              <div className="relative aspect-square bg-black">
                {design.imageUrl ? (
                  <Image
                    src={design.imageUrl}
                    alt={design.description}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-hush-accent"></div>
                  </div>
                )}
              </div>

              <div className="p-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-semibold text-hush-accent">
                    HUSH ORIGINAL
                  </span>
                  <span className="text-sm bg-green-600 px-3 py-1 rounded-full">
                    {design.originalityScore}% Original
                  </span>
                </div>

                <p className="text-sm text-gray-300 mb-3">
                  {design.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {design.trends.slice(0, 3).map((trend, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-hush-black px-2 py-1 rounded border border-gray-700"
                    >
                      {trend}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {designs.length === 0 && !loading && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">👕</div>
            <p className="text-gray-400 text-lg">
              No designs yet. Start by analyzing trends or generating a design!
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
