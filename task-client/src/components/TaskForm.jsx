import { useMemo, useState } from "react";

const todayInputValue = () => new Date().toISOString().split("T")[0];

const toInputValue = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().split("T")[0];
};

export default function TaskForm({
  mode = "create",
  initialTask = null,
  onSubmit,
  onCancel,
  loading = false,
}) {
  const [name, setName] = useState(() => initialTask?.name ?? "");
  const [dueDate, setDueDate] = useState(() =>
    toInputValue(initialTask?.dueDate)
  );
  const [status, setStatus] = useState(() => initialTask?.status ?? "Đang làm");
  const [error, setError] = useState("");

  const isEdit = mode === "edit";

  const submitLabel = useMemo(
    () => (isEdit ? "Lưu thay đổi" : "Thêm task"),
    [isEdit]
  );

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      setError("Tên task không được để trống");
      return;
    }

    if (!dueDate) {
      setError("Ngày hết hạn là bắt buộc");
      return;
    }

    const payload = {
      name: name.trim(),
      dueDate,
    };

    if (isEdit) {
      payload.status = status;
    }

    try {
      setError("");
      await Promise.resolve(onSubmit(payload));

      if (!isEdit) {
        setName("");
        setDueDate("");
        setStatus("Đang làm");
      }
    } catch (submitError) {
      setError(
        submitError?.message ?? "Không thể lưu task. Vui lòng thử lại."
      );
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <header className="task-form__header">
        <div>
          <p className="eyebrow">{isEdit ? "Chỉnh sửa" : "Thêm mới"}</p>
          <h2>{isEdit ? "Cập nhật Task" : "Task mới"}</h2>
          <p className="muted">
            Nhập tên công việc và ngày hết hạn. Trạng thái mặc định là
            &ldquo;Đang làm&rdquo;.
          </p>
        </div>
        {isEdit && (
          <button
            type="button"
            className="ghost-btn"
            onClick={onCancel}
            disabled={loading}
          >
            Hủy
          </button>
        )}
      </header>

      <label className="task-form__field">
        <span>Tên task</span>
        <input
          type="text"
          placeholder="Ví dụ: Hoàn thành báo cáo tuần"
          value={name}
          onChange={(event) => setName(event.target.value)}
          disabled={loading}
        />
      </label>

      <label className="task-form__field">
        <span>Ngày hết hạn</span>
        <input
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
          min={todayInputValue()}
          disabled={loading}
          required
        />
      </label>

      {isEdit && (
        <label className="task-form__field">
          <span>Trạng thái</span>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            disabled={loading}
          >
            <option value="Đang làm">Đang làm</option>
            <option value="Hoàn thành">Hoàn thành</option>
          </select>
        </label>
      )}

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="primary-btn" disabled={loading}>
        {loading ? "Đang lưu..." : submitLabel}
      </button>
    </form>
  );
}

