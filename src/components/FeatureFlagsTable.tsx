import { format } from "date-fns";
import { ToggleSwitch } from "./ToggleSwitch";
import "./FeatureFlagsTable.css";
import type { FeatureFlag } from "../types/featureFlag";

interface FeatureFlagsTableProps {
  flags: FeatureFlag[];
  togglingIds: Set<string>;
  onToggle: (id: string, currentEnabled: boolean) => void;
}

export const FeatureFlagsTable = ({
  flags,
  togglingIds,
  onToggle,
}: FeatureFlagsTableProps) => {
  if (flags.length === 0) {
    return (
      <div className="empty-state">
        <p>No feature flags found matching the current filters.</p>
      </div>
    );
  }

  const getEnvironmentBadgeClass = (env: string) => {
    const baseClass = "environment-badge";
    switch (env) {
      case "production":
        return `${baseClass} production`;
      case "staging":
        return `${baseClass} staging`;
      case "development":
        return `${baseClass} development`;
      default:
        return baseClass;
    }
  };

  return (
    <div className="table-container">
      <table className="feature-flags-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Environment</th>
            <th>Status</th>
            <th>Created Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {flags.map((flag) => {
            const isToggling = togglingIds.has(flag.id);
            return (
              <tr key={flag.id}>
                <td className="name-cell">{flag.name}</td>
                <td>
                  <span className={getEnvironmentBadgeClass(flag.environment)}>
                    {flag.environment}
                  </span>
                </td>
                <td>
                  <span
                    className={`status-badge ${flag.enabled ? "enabled" : "disabled"}`}
                  >
                    {flag.enabled ? "Enabled" : "Disabled"}
                  </span>
                </td>
                <td className="date-cell">
                  {format(new Date(flag.createdAt), "MMM dd, yyyy HH:mm")}
                </td>
                <td className="action-cell">
                  <ToggleSwitch
                    checked={flag.enabled}
                    onChange={() => onToggle(flag.id, flag.enabled)}
                    loading={isToggling}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
