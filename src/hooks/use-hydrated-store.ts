import { useEffect, useState } from "react";
import { usePortfolioStore } from "@/lib/portfolio/store";

export function useHydratedStore() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    usePortfolioStore.persist.rehydrate()?.then(() => setHydrated(true));
    // some zustand persist versions return void; handle that case too
    if (!usePortfolioStore.persist.rehydrate) setHydrated(true);
    setHydrated(true);
  }, []);

  return hydrated;
}
