import "./ToggleSwitch.css";

interface ToggleSwitchProps {
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export const ToggleSwitch = ({
  checked,
  onChange,
  disabled = false,
  loading = false,
}: ToggleSwitchProps) => {
  return (
    <label className={`toggle-switch ${disabled || loading ? "disabled" : ""}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled || loading}
      />
      <span className="slider">{loading && <span className="spinner" />}</span>
    </label>
  );
};
