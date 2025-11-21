const STATUS_OPTIONS = [
  { label: "Tất cả", value: "all" },
  { label: "Đang làm", value: "Đang làm" },
  { label: "Hoàn thành", value: "Hoàn thành" },
];

export default function StatusFilter({ value, onChange }) {
  return (
    <div className="status-filter">
      {STATUS_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`chip ${value === option.value ? "chip--active" : ""}`}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

