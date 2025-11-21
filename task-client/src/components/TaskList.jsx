const formatDate = (value) => {
  try {
    return new Intl.DateTimeFormat("vi-VN", {
      weekday: "short",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(new Date(value));
  } catch {
    return "Không xác định";
  }
};

export default function TaskList({
  tasks,
  onEdit,
  onDelete,
  onToggleStatus,
  loading,
}) {
  if (loading) {
    return (
      <div className="empty-state">
        <span className="spinner" aria-hidden="true" />
        <p>Đang tải danh sách task...</p>
      </div>
    );
  }

  if (!tasks.length) {
    return (
      <div className="empty-state">
        <p>Chưa có task nào. Hãy tạo task đầu tiên nhé!</p>
      </div>
    );
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => {
        const isDone = task.status === "Hoàn thành";
        return (
          <article
            key={task.id}
            className={`task-card ${isDone ? "task-card--done" : ""}`}
          >
            <header className="task-card__header">
              <span
                className={`status-badge ${
                  isDone ? "status-badge--done" : "status-badge--progress"
                }`}
              >
                {task.status}
              </span>
              <button type="button" className="ghost-btn" onClick={() => onEdit(task)}>
                Sửa
              </button>
            </header>

            <h3>{task.name}</h3>

            <p className="muted">Hạn cuối: {formatDate(task.dueDate)}</p>

            <footer className="task-card__actions">
              <button
                type="button"
                className="outline-btn"
                onClick={() => onToggleStatus(task)}
              >
                {isDone ? "Đưa về Đang làm" : "Hoàn thành"}
              </button>
              <button
                type="button"
                className="danger-btn"
                onClick={() => onDelete(task.id)}
              >
                Xóa
              </button>
            </footer>
          </article>
        );
      })}
    </div>
  );
}

