export type Environment = "development" | "staging" | "production";

export interface FeatureFlag {
  id: string;
  name: string;
  environment: Environment;
  enabled: boolean;
  createdAt: string;
}

export interface FeatureFlagFilters {
  environment: Environment | "all";
  status: "enabled" | "disabled" | "all";
}
