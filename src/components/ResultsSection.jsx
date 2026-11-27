import ResultCard from './ResultCard';

export default function ResultsSection({ results }) {
  if (!results || results.length === 0) return null;

  return (
    <section className="space-y-2.5" aria-label="Validation results" id="results">
      {results.map((result, index) => (
        <ResultCard key={result.lineNumber} result={result} index={index} />
      ))}
    </section>
  );
}
