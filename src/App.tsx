import { useState } from "react";
import { useFeatureFlags, useFilteredFlags } from "./hooks/useFeatureFlags";
import { FeatureFlagsTable } from "./components/FeatureFlagsTable";
import { ErrorNotification } from "./components/ErrorNotification";
import { LoadingSkeleton } from "./components/LoadingSkeleton";
import { Filters } from "./components/Filters";

import "./App.css";
import type { FeatureFlagFilters } from "./types/featureFlag";

function App() {
  const [filters, setFilters] = useState<FeatureFlagFilters>({
    environment: "all",
    status: "all",
  });

  const { featureFlags, loading, error, togglingIds, toggleFlag, clearError } =
    useFeatureFlags();

  const filteredFlags = useFilteredFlags(featureFlags, filters);

  const handleToggle = async (id: string, currentEnabled: boolean) => {
    const success = await toggleFlag(id, currentEnabled);
    if (!success) {
      // Error is already handled in the hook
      // Could add additional UI feedback here if needed
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Feature Flags Dashboard</h1>
        <p className="subtitle">
          Manage feature flags across different environments
        </p>
      </header>

      <main className="app-main">
        <Filters filters={filters} onFilterChange={setFilters} />

        {loading ? (
          <LoadingSkeleton />
        ) : (
          <FeatureFlagsTable
            flags={filteredFlags}
            togglingIds={togglingIds}
            onToggle={handleToggle}
          />
        )}

        {error && <ErrorNotification message={error} onClose={clearError} />}
      </main>
    </div>
  );
}

export default App;
