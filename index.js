let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const form = document.getElementById('taskForm');
const taskName = document.getElementById('taskName');
const taskDesc = document.getElementById('taskDesc');
const taskDeadline = document.getElementById('taskDeadline');
const tasksList = document.getElementById('tasksList');

const savedForm = JSON.parse(localStorage.getItem('formData')) || {};
taskName.value = savedForm.name || '';
taskDesc.value = savedForm.desc || '';
taskDeadline.value = savedForm.deadline || '';

taskName.oninput = () => localStorage.setItem('formData', JSON.stringify({name: taskName.value, desc: taskDesc.value, deadline: taskDeadline.value}));
taskDesc.oninput = taskName.oninput;
taskDeadline.oninput = taskName.oninput;

form.onsubmit = function(e) {
    e.preventDefault();
    
    if (!taskName.value.trim()) {
        alert('Введіть назву');
        return;
    }
    
    tasks.push({
        id: Date.now(),
        name: taskName.value.trim(),
        desc: taskDesc.value.trim(),
        deadline: taskDeadline.value,
        created: new Date().toLocaleString()
    });
    
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.removeItem('formData');
    form.reset();
    renderTasks();
};

// Видалення
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    if (!tasks.length) {
        tasksList.innerHTML = '<div class="empty">Немає задач</div>';
        return;
    }
    
    let html = '';
    for (let task of tasks) {
        html += `
            <div class="task">
                <button class="delete" onclick="deleteTask(${task.id})">×</button>
                <h3>${task.name}</h3>
                ${task.desc ? `<p>${task.desc}</p>` : ''}
                ${task.deadline ? `<small>Дедлайн: ${task.deadline}</small>` : ''}
                <small>Створено: ${task.created}</small>
            </div>
        `;
    }
    tasksList.innerHTML = html;
}

const themeBtn = document.getElementById('themeBtn');
themeBtn.onclick = function() {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    this.textContent = isDark ? 'Світла тема' : 'Темна тема';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
};

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    themeBtn.textContent = 'Світла тема';
}

renderTasks();