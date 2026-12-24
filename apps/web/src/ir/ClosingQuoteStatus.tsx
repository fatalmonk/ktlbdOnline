import { formatQuoteDate, type ClosingQuote } from "./closingQuote";

export function ClosingQuoteStatus({
  quote,
  retry,
}: {
  quote: ClosingQuote | null | undefined;
  retry: () => void;
}) {
  return (
    <span aria-live="polite">
      {quote ? (
        <>
          Close ·{" "}
          <time dateTime={quote.asOf}>{formatQuoteDate(quote.asOf)}</time>
        </>
      ) : quote === undefined ? (
        "Loading closing quote…"
      ) : (
        <>
          Closing quote unavailable{" "}
          <button
            type="button"
            onClick={retry}
            aria-label="Retry stock quote"
            className="inline-flex min-h-[44px] items-center font-semibold text-inherit underline underline-offset-2 focus-visible:outline focus-visible:outline-2"
          >
            Retry
          </button>
        </>
      )}
    </span>
  );
}
