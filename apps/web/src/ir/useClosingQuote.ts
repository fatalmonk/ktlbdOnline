import { useEffect, useState } from "react";
import { parseClosingQuote, type ClosingQuote } from "./closingQuote";

// Undefined = loading; null = unavailable; object = validated dated snapshot.
// This client never calls a live market-data API.
export function useClosingQuote() {
  const [quote, setQuote] = useState<ClosingQuote | null | undefined>(
    undefined,
  );
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timer = window.setTimeout(() => {
      if (active) setQuote(null);
      controller.abort();
    }, 5000);
    void (async () => {
      try {
        const response = await fetch("/data/ir/price.json", {
          signal: controller.signal,
          cache: "no-cache",
        });
        if (!response.ok) throw new Error("Closing quote unavailable");
        const data = parseClosingQuote(await response.json());
        if (active && !controller.signal.aborted) setQuote(data);
      } catch {
        if (active && !controller.signal.aborted) setQuote(null);
      } finally {
        window.clearTimeout(timer);
      }
    })();
    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [attempt]);

  const retry = () => {
    setQuote(undefined);
    setAttempt((previous) => previous + 1);
  };
  return { quote, retry };
}
