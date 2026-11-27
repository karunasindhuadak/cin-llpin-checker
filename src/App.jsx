import { useState, useCallback, useRef } from 'react';
import Header from './components/Header';
import InputSection from './components/InputSection';
import SummaryBar from './components/SummaryBar';
import ResultsSection from './components/ResultsSection';
import EmptyState from './components/EmptyState';
import Footer from './components/Footer';
import { parseInput } from './utils/parseInput';

export default function App() {
  const [results, setResults] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const resultsRef = useRef(null);

  const handleCheck = useCallback((rawText) => {
    setIsProcessing(true);

    // Use requestAnimationFrame to let the spinner paint before heavy work
    requestAnimationFrame(() => {
      setTimeout(() => {
        const parsed = parseInput(rawText);
        setResults(parsed);
        setIsProcessing(false);

        // Smooth-scroll to results after a brief paint delay
        requestAnimationFrame(() => {
          resultsRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        });
      }, 50);
    });
  }, []);

  const handleClear = useCallback(() => {
    setResults(null);
  }, []);

  const hasResults = results && results.length > 0;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-4xl space-y-4 px-4 py-6 sm:space-y-5 sm:px-6 sm:py-8 lg:px-8">
          <InputSection
            onCheck={handleCheck}
            onClear={handleClear}
            isProcessing={isProcessing}
          />

          <div ref={resultsRef}>
            {hasResults && <SummaryBar results={results} />}
          </div>

          {hasResults ? (
            <ResultsSection results={results} />
          ) : (
            !isProcessing && <EmptyState />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
