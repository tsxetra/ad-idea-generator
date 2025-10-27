import React, { useState, useCallback } from 'react';
import { generateMarketingAngles } from './services/geminiService';
import { Angle } from './types';
import Header from './components/Header';
import AngleCard from './components/AngleCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorDisplay from './components/ErrorDisplay';

const App: React.FC = () => {
  const [productInput, setProductInput] = useState<string>('');
  const [angles, setAngles] = useState<Angle[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasGenerated, setHasGenerated] = useState<boolean>(false);

  const handleGenerate = useCallback(async () => {
    if (!productInput.trim()) {
      setError('Please enter a product description.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAngles(null);
    setHasGenerated(true);

    try {
      const result = await generateMarketingAngles(productInput);
      setAngles(result);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [productInput]);

  return (
    <div className="min-h-screen bg-zinc-900 font-sans p-4">
        <div className="container mx-auto max-w-4xl relative z-10">
            <Header />

            <main className="mt-8">
                <div className="bg-zinc-800/80 p-6 rounded-xl border border-zinc-700 shadow-2xl">
                    <label htmlFor="product-input" className="block text-lg font-medium text-zinc-300 mb-2">
                        Enter Your Product or Idea
                    </label>
                    <textarea
                        id="product-input"
                        value={productInput}
                        onChange={(e) => setProductInput(e.target.value)}
                        placeholder="e.g., A smart coffee mug that keeps your drink at the perfect temperature for hours."
                        className="w-full h-28 p-3 bg-zinc-900 border border-zinc-600 rounded-md focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all text-white placeholder-zinc-500"
                        rows={3}
                        disabled={isLoading}
                    />
                    <button
                        onClick={handleGenerate}
                        disabled={isLoading}
                        className="mt-4 w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-bold rounded-md text-black bg-amber-400 hover:bg-amber-500 disabled:bg-zinc-700 disabled:text-zinc-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-900 focus:ring-amber-500 transition-colors"
                    >
                        {isLoading ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Generating...
                            </>
                        ) : 'Generate Marketing Angles'}
                    </button>
                </div>

                <div className="mt-10">
                    {isLoading && <LoadingSpinner />}
                    {error && <ErrorDisplay message={error} />}
                    {angles && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {angles.map((angle, index) => (
                                <AngleCard key={index} angle={angle} index={index} />
                            ))}
                        </div>
                    )}
                    {!isLoading && !error && !angles && hasGenerated && (
                         <div className="text-center text-zinc-500">
                             <p>No angles were generated. Please try a different product description.</p>
                         </div>
                    )}
                </div>
            </main>
        </div>
    </div>
  );
};

export default App;