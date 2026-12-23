import { useEffect, useRef, useState } from "react";

function isOverdue(task) {
  if (!task.dueDate || task.completed) return false;
  const today = new Date().toISOString().slice(0, 10);
  return task.dueDate < today;
}

function TaskItem({
  task,
  canMoveUp,
  canMoveDown,
  allowReorder,
  onToggle,
  onEdit,
  onDelete,
  onMove,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const editInputRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      editInputRef.current?.focus();
    }
  }, [isEditing]);

  const overdue = isOverdue(task);

  const handleSave = () => {
    const trimmed = draft.trim();
    if (!trimmed) {
      setDraft(task.title);
      setIsEditing(false);
      return;
    }
    const ok = onEdit(task.id, trimmed);
    if (ok) {
      setIsEditing(false);
    } else {
      editInputRef.current?.focus();
    }
  };

  const handleCancel = () => {
    setDraft(task.title);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  const prioClass = `prio-${task.priority.toLowerCase()}`;

  return (
    <li
      className={`task-item ${task.completed ? "completed" : ""} ${
        overdue ? "overdue" : ""
      }`}
    >
      {isEditing ? (
        <div className="edit-row">
          <input
            ref={editInputRef}
            type="text"
            value={draft}
            aria-label="Edit task title"
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button type="button" className="btn btn-sm" onClick={handleSave}>
            Save
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleCancel}
          >
            Cancel
          </button>
        </div>
      ) : (
        <>
          <div className="task-main">
            <input
              type="checkbox"
              checked={task.completed}
              aria-label={`Mark ${task.title} as ${
                task.completed ? "active" : "completed"
              }`}
              onChange={() => onToggle(task.id)}
            />
            <div>
              <p className="task-title">{task.title}</p>
              <div className="task-meta">
                <span className={`badge ${prioClass}`}>{task.priority}</span>
                <span className="badge cat-badge">{task.category}</span>
                {task.dueDate && (
                  <span className="badge due-badge">Due: {task.dueDate}</span>
                )}
                {overdue && <span className="badge overdue-badge">Overdue</span>}
              </div>
            </div>
          </div>

          <div className="task-actions">
            {allowReorder && (
              <>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={!canMoveUp}
                  aria-label="Move task up"
                  onClick={() => onMove(task.id, -1)}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={!canMoveDown}
                  aria-label="Move task down"
                  onClick={() => onMove(task.id, 1)}
                >
                  ↓
                </button>
              </>
            )}
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setDraft(task.title);
                setIsEditing(true);
              }}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TaskItem;
