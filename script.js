const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const datetimeInput = document.getElementById('datetimeInput');
const taskList = document.getElementById('taskList');

let tasks = [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const data = localStorage.getItem('tasks');
    if (data) tasks = JSON.parse(data);
    else tasks = [];
}

function formatDateTime(dt) {
    if (!dt) return '';
    const d = new Date(dt);
    return d.toLocaleString('en-IN', {
        year: 'numeric', month: 'short', day: '2-digit',
        hour: '2-digit', minute: '2-digit'
    });
}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, idx) => {
        const li = document.createElement('li');
        li.className = 'taskItem' + (task.completed ? ' completed' : '');

        if (task.editing) {
            li.innerHTML = `
                <input class="edit-input" type="text" value="${task.text}">
                <input class="edit-datetime" type="datetime-local" value="${task.datetime}">
                <span class="actions">
                    <button onclick="saveEdit(${idx}, this)">Save</button>
                    <button onclick="cancelEdit(${idx})">Cancel</button>
                </span>
            `;
        } else {
            li.innerHTML = `
                <span><strong>${task.text}</strong>
                    <em style="margin-left:8px;font-size:13px;color:#aad;">${formatDateTime(task.datetime)}</em>
                </span>
                <span class="actions">
                    <button onclick="toggleComplete(${idx})">${task.completed ? 'Undo' : 'Done'}</button>
                    <button onclick="editTask(${idx})">Edit</button>
                    <button class="delete-btn" onclick="deleteTask(${idx})">Delete</button>
                </span>
            `;
        }
        taskList.appendChild(li);
    });
}

taskForm.onsubmit = (e) => {
    e.preventDefault();
    tasks.push({
        text: taskInput.value,
        datetime: datetimeInput.value,
        completed: false,
        editing: false,
    });
    saveTasks();
    renderTasks();
    taskForm.reset();
};

window.toggleComplete = function(idx) {
    tasks[idx].completed = !tasks[idx].completed;
    saveTasks();
    renderTasks();
};

window.editTask = function(idx) {
    tasks.forEach((t, i) => t.editing = (i === idx));
    saveTasks();
    renderTasks();
};

window.saveEdit = function(idx, btn) {
    const li = btn.closest('.taskItem');
    const newText = li.querySelector('.edit-input').value;
    const newDate = li.querySelector('.edit-datetime').value;
    if (newText && newDate) {
        tasks[idx].text = newText;
        tasks[idx].datetime = newDate;
        tasks[idx].editing = false;
        saveTasks();
        renderTasks();
    } else {
        alert('Enter description and date/time!');
    }
};

window.cancelEdit = function(idx) {
    tasks[idx].editing = false;
    renderTasks();
};

window.deleteTask = function(idx) {
    if (confirm('Delete this task?')) {
        tasks.splice(idx, 1);
        saveTasks();
        renderTasks();
    }
};

window.onload = () => {
    loadTasks();
    renderTasks();
};
