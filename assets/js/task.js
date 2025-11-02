class Task {
  //Properties initialization
  constructor(id, title, priority) {
    this.id = id;
    this.title = title;
    this.priority = priority;
    this.completed = false;
    this.createAt = new Date();
  }
  toggle() {
    this.completed = !this.completed;
  }
  getFormattedDate() {
    const now = new Date();
    const diff = now - this.createAt;
    const minutes = Math.floor(diff / 60000);
    const hour = Math.floor(minutes / 60);
    const days = Math.floor(hour / 24);

    if (days > 0) return `${days} day${days > 1 ? "s" : ""} ago`;
    if (hour > 0) return `${hour} hour${hour > 1 ? "s" : ""} ago`;
    if (minutes > 0) return `${minutes} minutes${minutes > 1 ? "s" : ""} ago`;
    return "Just now";
  }
}

class TaskManager {
  constructor() {
    this.tasks = [];
    this.currentFilter = "all";
    this.nextId = 1;
    this.init();
  }
  init() {
    this.addTaskDirectly("Completed project documentation", "high");
    this.addTaskDirectly("Reading code", "medium");
    this.addTaskDirectly("Update a package", "low");
    this.render();
  }
  addTaskDirectly(title, priority) {
    const task = new Task(this.nextId++, title, priority);
    this.tasks.push(task);
  }
  addTask() {
    const input = document.getElementById("taskInput");
    const prioritySelect = document.getElementById("prioritySelect");
    const title = input.value.trim();

    if (title === "") {
      alert("Title must not be empty");
      return;
    }
  }
}
