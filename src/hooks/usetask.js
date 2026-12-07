import { useState, useEffect } from "react";
import {
  ADDTask,
  GETTask,
  UPDATETask,
  DELETETask,
  UPDATETaskStatus,
} from "../api/taskapi";

const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [loading, setLoading] = useState(true);
  const [priority, setPriority] = useState("medium");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sort, setSort] = useState("newest");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingID, setDeletingID] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    GETTask()
      .then((data) => setTasks(data))
      .catch((err) => {
        console.log(err);
        setError(err.message || "Failed to load tasks");
      })
      .finally(() => setLoading(false));
  }, []);

  const AddTask = async () => {
    if (task.trim() !== "") {
      try {
        setSaving(true);
        const data = await ADDTask(task, dueDate, priority);
        setTask("");
        setDueDate("");
        setPriority("medium");
        setTasks((prevTasks) => [...prevTasks, data]);
        ShowMessage("Task added Successfully");
      } catch (err) {
        console.log(err);
      } finally {
        setSaving(false);
      }
    }
  };

  const UpdateTask = async () => {
    if (task.trim() == "") return;

    try {
      setSaving(true);
      if (editIndex !== null) {
        const id = editIndex;
        const data = await UPDATETask(id, task, dueDate, priority);
        setTasks((prevTasks) =>
          prevTasks.map((item) => (item._id === id ? data : item))
        );
        setTask("");
        setDueDate("");
        setPriority("medium");
        setEditIndex(null);
        ShowMessage("Task updated successfully");
      }
    } catch (err) {
      console.log(err);
    } finally {
      setSaving(false);
    }
  };
  const UpdateStatus = async (item) => {
    try {
      let newStatus;

      if (item.status === "pending") {
        newStatus = "completed";
      } else if (item.status === "completed") {
        newStatus = "cancelled";
      } else {
        newStatus = "pending";
      }

      const data = await UPDATETaskStatus(item._id, newStatus);

      setTasks((prevTasks) =>
        prevTasks.map((task) => (task._id === item._id ? data : task))
      );

      ShowMessage("Task updated successfully");
    } catch (err) {
      console.log(err);
    }
  };

  const EditTask = (item) => {
    setTask(item.title);
    setDueDate(
      item.dueDate ? new Date(item.dueDate).toISOString().split("T")[0] : ""
    );
    setPriority(item.priority || "medium");

    setEditIndex(item._id);
  };

  const DeleteTask = async (id) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this task?"
      );
      if (!confirmDelete) return;
      setDeletingID(id);
      await DELETETask(id);
      setTasks((prev) => prev.filter((task) => task._id !== id));
      ShowMessage("Task deleted successfully");
    } catch (err) {
      console.log(err);
    } finally {
      setDeletingID(null);
    }
  };

  const CancelEdit = () => {
    setTask("");
    setDueDate("");
    setPriority("medium");
    setEditIndex(null);
  };

  const ShowMessage = (text) => {
    clearTimeout(window.messageTimer);
    setMessage(text);
    window.messageTimer = setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  const filteredTasks = tasks.filter((item) => {
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueDate = item.dueDate ? new Date(item.dueDate) : null;

    if (dueDate) {
      dueDate.setHours(0, 0, 0, 0);
    }

    const isOverdue = dueDate && dueDate < today && item.status === "pending";

    const matchFilter =
      filter === "all" ||
      item.status === filter ||
      (filter === "overdue" && isOverdue);

    const matchPriority =
      priorityFilter === "all" || item.priority === priorityFilter;

    return matchFilter && matchPriority && matchSearch;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sort === "newest") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }

    return new Date(a.createdAt) - new Date(b.createdAt);
  });

  const completedCount = tasks.filter(
    (item) => item.status === "completed"
  ).length;

  const pendingCount = tasks.filter((item) => item.status === "pending").length;
  const cancelledCount = tasks.filter(
    (item) => item.status === "cancelled"
  ).length;
  const overdueCount = tasks.filter((item) => {
    if (!item.dueDate || item.status !== "pending") {
      return false;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(item.dueDate);
    dueDate.setHours(0, 0, 0, 0);

    return dueDate < today;
  }).length;

  const totalCount = tasks.length;

  return {
    tasks,
    task,
    setTask,
    dueDate,
    setDueDate,
    loading,
    error,
    sortedTasks,
    search,
    setSearch,
    filteredTasks,
    filter,
    setFilter,
    sort,
    setSort,
    setPriority,
    priority,
    AddTask,
    EditTask,
    DeleteTask,
    UpdateTask,
    UpdateStatus,
    editIndex,
    CancelEdit,
    message,
    saving,
    deletingID,
    completedCount,
    pendingCount,
    totalCount,
    cancelledCount,
    overdueCount,
    priorityFilter,
    setPriorityFilter,
  };
};

export default useTasks;
