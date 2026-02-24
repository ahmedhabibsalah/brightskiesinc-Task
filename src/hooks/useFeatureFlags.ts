import { useState, useEffect, useCallback } from "react";
import { featureFlagService, ApiError } from "../services/api";
import type { FeatureFlag, FeatureFlagFilters } from "../types/featureFlag";

export const useFeatureFlags = () => {
  const [featureFlags, setFeatureFlags] = useState<FeatureFlag[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [togglingIds, setTogglingIds] = useState<Set<string>>(new Set());

  const fetchFlags = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await featureFlagService.fetchFeatureFlags();
      setFeatureFlags(data);
    } catch (err) {
      const errorMessage =
        err instanceof ApiError ? err.message : "Failed to load feature flags";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFlags();
  }, [fetchFlags]);

  const toggleFlag = async (
    id: string,
    currentEnabled: boolean,
  ): Promise<boolean> => {
    // Add to toggling set
    setTogglingIds((prev) => new Set(prev).add(id));

    // Optimistic update
    const previousFlags = [...featureFlags];
    setFeatureFlags((prev) =>
      prev.map((flag) =>
        flag.id === id ? { ...flag, enabled: !currentEnabled } : flag,
      ),
    );

    try {
      await featureFlagService.toggleFeatureFlag(id, !currentEnabled);
      return true;
    } catch (err) {
      // Rollback on error
      setFeatureFlags(previousFlags);
      const errorMessage =
        err instanceof ApiError ? err.message : "Failed to toggle feature flag";
      setError(errorMessage);
      return false;
    } finally {
      // Remove from toggling set
      setTogglingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  const clearError = () => setError(null);

  return {
    featureFlags,
    loading,
    error,
    togglingIds,
    toggleFlag,
    clearError,
    refetch: fetchFlags,
  };
};

export const useFilteredFlags = (
  flags: FeatureFlag[],
  filters: FeatureFlagFilters,
): FeatureFlag[] => {
  return flags.filter((flag) => {
    const matchesEnvironment =
      filters.environment === "all" || flag.environment === filters.environment;

    const matchesStatus =
      filters.status === "all" ||
      (filters.status === "enabled" && flag.enabled) ||
      (filters.status === "disabled" && !flag.enabled);

    return matchesEnvironment && matchesStatus;
  });
};
