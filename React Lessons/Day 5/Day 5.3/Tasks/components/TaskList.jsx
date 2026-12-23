import TaskItem from "./TaskItem.jsx";

const emptyMessages = {
  All: "No tasks yet. Add your first task above to get started!",
  Active: "All caught up! No active tasks remaining.",
  Completed: "No completed tasks yet. Check off a task to see it here.",
};

function TaskList({
  tasks,
  statusFilter,
  hasSearchOrCategory,
  allowReorder,
  onToggle,
  onEdit,
  onDelete,
  onMove,
}) {
  if (tasks.length === 0) {
    return (
      <section className="panel">
        <div className="empty-state">
          {hasSearchOrCategory
            ? "No tasks match your search or category filter."
            : emptyMessages[statusFilter]}
        </div>
      </section>
    );
  }

  return (
    <section className="panel">
      <ul className="task-list">
        {tasks.map((task, idx) => (
          <TaskItem
            key={task.id}
            task={task}
            canMoveUp={idx > 0}
            canMoveDown={idx < tasks.length - 1}
            allowReorder={allowReorder}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
            onMove={onMove}
          />
        ))}
      </ul>
    </section>
  );
}

export default TaskList;
