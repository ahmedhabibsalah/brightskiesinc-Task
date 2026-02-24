import type { Environment, FeatureFlagFilters } from "../types/featureFlag";
import "./Filters.css";

interface FiltersProps {
  filters: FeatureFlagFilters;
  onFilterChange: (filters: FeatureFlagFilters) => void;
}

export const Filters = ({ filters, onFilterChange }: FiltersProps) => {
  const environments: Array<Environment | "all"> = [
    "all",
    "development",
    "staging",
    "production",
  ];
  const statuses: Array<"all" | "enabled" | "disabled"> = [
    "all",
    "enabled",
    "disabled",
  ];

  return (
    <div className="filters">
      <div className="filter-group">
        <label htmlFor="environment-filter">Environment:</label>
        <select
          id="environment-filter"
          value={filters.environment}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              environment: e.target.value as Environment | "all",
            })
          }
        >
          {environments.map((env) => (
            <option key={env} value={env}>
              {env.charAt(0).toUpperCase() + env.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="status-filter">Status:</label>
        <select
          id="status-filter"
          value={filters.status}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              status: e.target.value as "all" | "enabled" | "disabled",
            })
          }
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
