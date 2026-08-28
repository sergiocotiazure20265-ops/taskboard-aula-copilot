const taskForm = document.getElementById('taskForm');
const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const taskCount = document.getElementById('taskCount');

let tasks = loadTasks();

function loadTasks() {
    const storedTasks = localStorage.getItem('taskboard.tasks');

    if (!storedTasks) {
        return [];
    }

    try {
        return JSON.parse(storedTasks);
    } catch (error) {
        console.error('Não foi possível carregar as tarefas.', error);
        return [];
    }
}

function saveTasks() {
    localStorage.setItem('taskboard.tasks', JSON.stringify(tasks));
}

function createTask(title, description) {
    return {
        id: crypto.randomUUID(),
        title,
        description,
        createdAt: new Date().toISOString()
    };
}

function formatTaskDate(date) {
    return new Intl.DateTimeFormat('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'short'
    }).format(new Date(date));
}

function removeTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = '';
    taskCount.textContent = `${tasks.length} tarefa(s)`;
    emptyState.style.display = tasks.length === 0 ? 'block' : 'none';

    tasks.forEach(task => {
        const item = document.createElement('article');
        item.className = 'task-item';

        const content = document.createElement('div');

        const title = document.createElement('h3');
        title.textContent = task.title;

        const description = document.createElement('p');
        description.textContent = task.description || 'Sem descrição.';

        const createdAt = document.createElement('small');
        createdAt.textContent = `Incluída em ${formatTaskDate(task.createdAt)}`;

        const removeButton = document.createElement('button');
        removeButton.className = 'btn btn-danger';
        removeButton.type = 'button';
        removeButton.textContent = 'Excluir';
        removeButton.addEventListener('click', () => removeTask(task.id));

        content.appendChild(title);
        content.appendChild(description);
        content.appendChild(createdAt);

        item.appendChild(content);
        item.appendChild(removeButton);
        taskList.appendChild(item);
    });
}

taskForm.addEventListener('submit', event => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();

    if (!title) {
        alert('Informe o título da tarefa.');
        return;
    }

    tasks.push(createTask(title, description));
    saveTasks();
    renderTasks();

    taskForm.reset();
    titleInput.focus();
});

renderTasks();
