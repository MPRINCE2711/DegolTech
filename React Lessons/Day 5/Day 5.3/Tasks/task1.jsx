// Day 5.3 exercise: task manager with lifted state and browser storage.
import { useEffect, useRef, useState } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskFilter from "./components/TaskFilter.jsx";
import TaskStats from "./components/TaskStats.jsx";
import TaskList from "./components/TaskList.jsx";
import { loadFromStorage, saveToStorage } from "./utils/storage.js";

const TASKS_KEY = "focusboard_tasks_v1";
const FILTER_KEY = "focusboard_filter_v1";
const PRIORITY_RANK = { High: 0, Medium: 1, Low: 2 };

const defaultTasks = [
  {
    id: "seed-1",
    title: "Complete Day 5 FocusBoard task manager",
    priority: "High",
    category: "Study",
    dueDate: "",
    completed: false,
  },
  {
    id: "seed-2",
    title: "Review lifted state & immutable array updates",
    priority: "Medium",
    category: "Study",
    dueDate: "",
    completed: true,
  },
];

function createId() {
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function App() {
  // Lazy initializers prevent parsing localStorage on every render
  const [tasks, setTasks] = useState(() => {
    const loaded = loadFromStorage(TASKS_KEY, defaultTasks);
    return Array.isArray(loaded) ? loaded : defaultTasks;
  });
  const [statusFilter, setStatusFilter] = useState(() => {
    const saved = loadFromStorage(FILTER_KEY, "All");
    return ["All", "Active", "Completed"].includes(saved) ? saved : "All";
  });
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortBy, setSortBy] = useState("manual");
  const [search, setSearch] = useState("");
  const [formError, setFormError] = useState("");
  const [lastDeleted, setLastDeleted] = useState(null);
  const searchRef = useRef(null);

  useEffect(() => {
    saveToStorage(TASKS_KEY, tasks);
  }, [tasks]);

  useEffect(() => {
    saveToStorage(FILTER_KEY, statusFilter);
  }, [statusFilter]);

  // Keyboard shortcut: press "/" outside inputs to focus search
  useEffect(() => {
    const handleKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Derived stats (never duplicated in state)
  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const remainingCount = totalCount - completedCount;

  const query = search.trim().toLowerCase();
  const filteredTasks = tasks.filter((task) => {
    if (statusFilter === "Active" && task.completed) return false;
    if (statusFilter === "Completed" && !task.completed) return false;
    if (categoryFilter !== "All" && task.category !== categoryFilter) return false;
    if (query && !task.title.toLowerCase().includes(query)) return false;
    return true;
  });

  const visibleTasks =
    sortBy === "priority"
      ? [...filteredTasks].sort(
          (a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
        )
      : filteredTasks;

  const handleAddTask = ({ title, priority, category, dueDate }) => {
    const trimmed = title.trim();
    if (!trimmed) {
      setFormError("Task title cannot be empty.");
      return false;
    }

    const exists = tasks.some(
      (t) => t.title.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      setFormError("That task already exists (duplicate titles are not allowed).");
      return false;
    }

    setTasks((prev) => [
      {
        id: createId(),
        title: trimmed,
        priority,
        category,
        dueDate,
        completed: false,
      },
      ...prev,
    ]);
    setFormError("");
    return true;
  };

  const handleToggle = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleEdit = (id, newTitle) => {
    const duplicate = tasks.some(
      (t) => t.id !== id && t.title.toLowerCase() === newTitle.toLowerCase()
    );
    if (duplicate) {
      setFormError("Cannot rename: another task already has that title.");
      return false;
    }
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title: newTitle } : t))
    );
    setFormError("");
    return true;
  };

  const handleDelete = (id) => {
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return;
    setLastDeleted({ task: tasks[index], index });
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleUndoDelete = () => {
    if (!lastDeleted) return;
    setTasks((prev) => {
      const next = [...prev];
      const insertAt = Math.min(lastDeleted.index, next.length);
      next.splice(insertAt, 0, lastDeleted.task);
      return next;
    });
    setLastDeleted(null);
  };

  const handleMove = (id, direction) => {
    setTasks((prev) => {
      const index = prev.findIndex((t) => t.id === id);
      const targetIndex = index + direction;
      if (index === -1 || targetIndex < 0 || targetIndex >= prev.length) {
        return prev;
      }
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
  };

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  };

  const allowReorder =
    sortBy === "manual" &&
    statusFilter === "All" &&
    categoryFilter === "All" &&
    !query;

  return (
    <>
      <header className="app-header">
        <div className="inner">
          <div>
            <h1>FocusBoard</h1>
            <p>Day 5 — Persistent Task Manager Pro (Lifted State + localStorage + useRef)</p>
          </div>
        </div>
      </header>

      <main className="container">
        <TaskStats
          total={totalCount}
          completed={completedCount}
          remaining={remainingCount}
          onClearCompleted={handleClearCompleted}
        />

        <TaskForm
          onAddTask={handleAddTask}
          error={formError}
          onClearError={() => setFormError("")}
        />

        <TaskFilter
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          categoryFilter={categoryFilter}
          onCategoryFilterChange={setCategoryFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
          search={search}
          onSearchChange={setSearch}
          searchRef={searchRef}
        />

        {lastDeleted && (
          <div className="undo-bar" role="status">
            <span>Deleted "{lastDeleted.task.title}"</span>
            <div>
              <button
                type="button"
                className="btn btn-sm"
                onClick={handleUndoDelete}
              >
                Undo
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setLastDeleted(null)}
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        <TaskList
          tasks={visibleTasks}
          statusFilter={statusFilter}
          hasSearchOrCategory={Boolean(query) || categoryFilter !== "All"}
          allowReorder={allowReorder}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onMove={handleMove}
        />
      </main>
    </>
  );
}

export default App;
