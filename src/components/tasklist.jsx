const TaskList = ({
  tasks,
  DeleteTask,
  EditTask,
  deletingID,
  UpdateStatus,
}) => {
  return (
    <div>
      {Array.isArray(tasks) &&
        tasks.map((item) => {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          const dueDate = item.dueDate ? new Date(item.dueDate) : null;
          if (dueDate) {
            dueDate.setHours(0, 0, 0, 0);
          }

          const isOverdue =
            dueDate && dueDate < today && item.status === "pending";

          return (
            <div
              className={
                item.status === "completed" ? "list completed-card" : "list"
              }
              key={item._id}
            >
              <p
                style={{
                  textDecoration:
                    item.status === "completed" ? "line-through" : "none",
                  color: item.status === "completed" ? "gray" : "black",
                }}
              >
                {item.title}
              </p>

              {item.dueDate && (
                <p> Date: {new Date(item.dueDate).toLocaleDateString()}</p>
              )}
              {isOverdue && <p className="overdue">🔴 Overdue</p>}
              <p className={`priority ${item.priority}`}>
                Priority: {item.priority || "medium"}
              </p>

              <p
                className={
                  item.status === "completed"
                    ? "status completed"
                    : item.status === "cancelled"
                    ? "status cancelled"
                    : "status pending"
                }
              >
                {item.status === "completed"
                  ? "✅ Completed"
                  : item.status === "cancelled"
                  ? "❌ Cancelled"
                  : "⏳ Pending"}
              </p>

              <div className="actions">
                {" "}
                <button
                  className="delete-btn"
                  disabled={deletingID === item._id}
                  onClick={() => DeleteTask(item._id)}
                >
                  {deletingID === item._id ? "Deleting....." : "Delete"}
                </button>
                <button
                  className="status-btn"
                  onClick={() => UpdateStatus(item)}
                >
                  {item.status === "pending"
                    ? "Complete"
                    : item.status === "completed"
                    ? "Cancel"
                    : "Undo"}
                </button>
                <button className="edit-btn" onClick={() => EditTask(item)}>
                  Edit
                </button>
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default TaskList;
