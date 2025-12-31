import "./AddTask.css";

export default function AddTask({ task, setTask, handleAdd }) {
  function handleSubmit(e) {
    e.preventDefault();
    if (e.target.task.value === "") {
      return;
    }
    handleAdd(task);
  }

  return (
    <section className="addTask">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Add Task"
          name="task"
          autoComplete="off"
          maxLength="25"
          value={task.name || ""}
          onChange={(e) => setTask({ ...task, name: e.target.value })}
        />
        <button>{task.id ? "Update": "Add Task"} </button>
      </form>
    </section>
  );
}
