const TaskForm = ({
  task,
  setTask,
  setDueDate,
  dueDate,
  AddTask,
  editIndex,
  saving,
  UpdateTask,
  priority,
  setPriority,
  CancelEdit,
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    editIndex !== null ? UpdateTask() : AddTask();
  };
  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        type="text"
        placeholder="Enter a task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <input
        className="task-input"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <select
        className="task-input"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit" className="add-btn">
        {saving ? "Saving......" : editIndex !== null ? "Update" : "Add"}
      </button>

      {editIndex !== null && (
        <button type="button" className="cancel-btn" onClick={CancelEdit}>
          Cancel
        </button>
      )}
    </form>
  );
};

export default TaskForm;
