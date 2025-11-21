import { useCallback, useEffect, useState } from "react";
import StatusFilter from "../components/StatusFilter";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from "../api/tasks";

const mapErrorMessage = (error, fallback) =>
  error?.response?.data?.message ??
  error?.message ??
  fallback ??
  "Đã xảy ra lỗi. Vui lòng thử lại.";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("all");
  const [editingTask, setEditingTask] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [error, setError] = useState("");

  const fetchTasks = useCallback(async (statusValue) => {
    setLoading(true);
    setError("");
    try {
      const data = await getTasks(statusValue);
      setTasks(data);
    } catch (err) {
      setError(mapErrorMessage(err, "Không thể tải danh sách task"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks(filter === "all" ? undefined : filter);
  }, [fetchTasks, filter]);

  const showToast = useCallback((message, variant = "success") => {
    setToast({ message, variant });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleCreate = async (payload) => {
    try {
      setActionLoading(true);
      await createTask(payload);
      showToast("Đã thêm task mới!");
      await fetchTasks(filter === "all" ? undefined : filter);
    } catch (err) {
      setError(mapErrorMessage(err, "Không thể tạo task"));
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdate = async (payload) => {
    if (!editingTask) return;
    try {
      setActionLoading(true);
      await updateTask(editingTask.id, payload);
      showToast("Đã cập nhật task");
      setEditingTask(null);
      await fetchTasks(filter === "all" ? undefined : filter);
    } catch (err) {
      setError(mapErrorMessage(err, "Không thể cập nhật task"));
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Bạn chắc muốn xóa task này?");
    if (!confirmDelete) return;

    try {
      await deleteTask(id);
      showToast("Đã xóa task", "neutral");
      if (editingTask?.id === id) {
        setEditingTask(null);
      }
      await fetchTasks(filter === "all" ? undefined : filter);
    } catch (err) {
      setError(mapErrorMessage(err, "Không thể xóa task"));
    }
  };

  const handleToggleStatus = async (task) => {
    const nextStatus = task.status === "Hoàn thành" ? "Đang làm" : "Hoàn thành";
    try {
      await updateTask(task.id, { status: nextStatus });
      showToast(
        nextStatus === "Hoàn thành"
          ? "Tuyệt! Task đã hoàn thành."
          : "Đã chuyển task về trạng thái Đang làm",
        "neutral"
      );
      await fetchTasks(filter === "all" ? undefined : filter);
    } catch (err) {
      setError(mapErrorMessage(err, "Không thể cập nhật trạng thái"));
    }
  };

  const activeFormMode = editingTask ? "edit" : "create";

  const formSubmitHandler = editingTask ? handleUpdate : handleCreate;

  return (
    <section className="tasks-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Personal Task Manager</p>
          <h1>Danh sách công việc</h1>
          <p className="muted">
            Theo dõi các nhiệm vụ quan trọng, cập nhật trạng thái và hoàn thành mục
            tiêu đúng hạn.
          </p>
        </div>
        <StatusFilter value={filter} onChange={setFilter} />
      </header>

      {toast && (
        <div className={`toast toast--${toast.variant}`}>{toast.message}</div>
      )}

      {error && <div className="alert alert--error">{error}</div>}

      <div className="layout-grid">
        <TaskForm
          key={editingTask?.id ?? "create"}
          mode={activeFormMode}
          initialTask={editingTask}
          onSubmit={formSubmitHandler}
          onCancel={() => setEditingTask(null)}
          loading={actionLoading}
        />

        <div className="tasks-panel">
          <TaskList
            tasks={tasks}
            onEdit={setEditingTask}
            onDelete={handleDelete}
            onToggleStatus={handleToggleStatus}
            loading={loading}
          />
        </div>
      </div>
    </section>
  );
}

