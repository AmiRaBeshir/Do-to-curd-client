import TaskForm from "../components/TaskForm";
import TaskList from "../components/tasklist";
import useTasks from "../hooks/useTask";
const Tasks = () => {
  const {
    task,
    setTask,
    loading,
    error,
    search,
    dueDate,
    setDueDate,
    setSearch,
    AddTask,
    UpdateTask,
    UpdateStatus,
    priorityFilter,
    setPriorityFilter,
    EditTask,
    DeleteTask,
    sortedTasks,
    completedCount,
    pendingCount,
    totalCount,
    priority,
    cancelledCount,
    sort,
    filter,
    setPriority,
    setSort,
    setFilter,
    editIndex,
    message,
    saving,
    deletingID,
    overdueCount,
    CancelEdit,
  } = useTasks();

  if (loading) {
    return (
      <div className="container">
        <h1>Tasks</h1>
        <p>Loading tasks...</p>
      </div>
    );
  }
  if (error) return <h2>{error}</h2>;

  return (
    <div className="container">
      <div className="tasks-header">
        <span className="logo">✅</span>
        <div>
          <h1>My Tasks</h1>
          <p>Stay organized, get things done!</p>
        </div>
      </div>

      <div className="task_counter">
        <div className="counter counter_total">
          <span>Total : </span>
          <strong>{totalCount}</strong>
        </div>
        <div className="counter counter_completed">
          <span>Completed : </span>
          <strong>{completedCount}</strong>
        </div>
        <div className="counter counter_pending">
          <span>Pending : </span>
          <strong>{pendingCount}</strong>
        </div>
        <div className="counter counter_cancelled">
          <span>Cancelled : </span>
          <strong>{cancelledCount}</strong>
        </div>
        <div className="counter counter_overdue">
          <span>Overdue : </span>
          <strong>{overdueCount}</strong>
        </div>
      </div>

      {message && <p>{message}</p>}

      <div className="filters">
        <input
          className="search-input"
          type="text"
          placeholder="Search...."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filter-row">
          <button
            className={filter === "all" ? "active-filter" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={filter === "pending" ? "active-filter" : ""}
            onClick={() => setFilter("pending")}
          >
            Pending
          </button>
          <button
            className={filter === "completed" ? "active-filter" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
          <button
            className={filter === "cancelled" ? "active-filter" : ""}
            onClick={() => setFilter("cancelled")}
          >
            Cancelled
          </button>
          <button
            className={filter === "overdue" ? "active-filter" : ""}
            onClick={() => setFilter("overdue")}
          >
            Overdue
          </button>
        </div>

        <div className="filter-row">
          <span className="filter-label">Priority:</span>
          <button
            className={priorityFilter === "all" ? "active-filter" : ""}
            onClick={() => setPriorityFilter("all")}
          >
            All
          </button>
          <button
            className={priorityFilter === "high" ? "active-filter" : ""}
            onClick={() => setPriorityFilter("high")}
          >
            High
          </button>
          <button
            className={priorityFilter === "medium" ? "active-filter" : ""}
            onClick={() => setPriorityFilter("medium")}
          >
            Medium
          </button>
          <button
            className={priorityFilter === "low" ? "active-filter" : ""}
            onClick={() => setPriorityFilter("low")}
          >
            Low
          </button>
          <button
            className="clear-btn"
            onClick={() => {
              setFilter("all");
              setPriorityFilter("all");
            }}
          >
            Clear Filters
          </button>
        </div>

        <div className="filter-row">
          <select
            className="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
          <div className="active-filters">
            <span>
              Status:{" "}
              {filter === "all"
                ? "All"
                : filter.charAt(0).toUpperCase() + filter.slice(1)}
            </span>
            <span>
              Priority:{" "}
              {priorityFilter === "all"
                ? "All"
                : priorityFilter.charAt(0).toUpperCase() +
                  priorityFilter.slice(1)}
            </span>
          </div>
        </div>
      </div>

      <TaskForm
        saving={saving}
        task={task}
        setTask={setTask}
        dueDate={dueDate}
        setDueDate={setDueDate}
        priority={priority}
        setPriority={setPriority}
        AddTask={AddTask}
        UpdateTask={UpdateTask}
        editIndex={editIndex}
        CancelEdit={CancelEdit}
      />

      {sortedTasks.length === 0 ? (
        <div className="empty-state">
          <span>🎉</span>
          <h3>All Clear!</h3>
          <p>No tasks here. Add your first task and crush your day!</p>
        </div>
      ) : (
        <TaskList
          tasks={sortedTasks}
          deletingID={deletingID}
          DeleteTask={DeleteTask}
          EditTask={EditTask}
          UpdateStatus={UpdateStatus}
        />
      )}
    </div>
  );
};
export default Tasks;
