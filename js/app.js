const taskForm = document.getElementById('taskForm');
const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const taskCount = document.getElementById('taskCount');
const formHeading = document.getElementById('formHeading');
const submitButton = document.getElementById('submitButton');
const cancelButton = document.getElementById('cancelButton');

let tasks = loadTasks();
let editingTaskId = null;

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

function removeTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function startEditingTask(task) {
    editingTaskId = task.id;
    titleInput.value = task.title;
    descriptionInput.value = task.description || '';
    formHeading.textContent = 'Editar tarefa';
    submitButton.textContent = 'Salvar alterações';
    cancelButton.hidden = false;
    titleInput.focus();
}

function cancelEditing() {
    editingTaskId = null;
    taskForm.reset();
    formHeading.textContent = 'Nova tarefa';
    submitButton.textContent = 'Adicionar tarefa';
    cancelButton.hidden = true;
    titleInput.focus();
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

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const editButton = document.createElement('button');
        editButton.className = 'btn btn-secondary';
        editButton.type = 'button';
        editButton.textContent = 'Editar';
        editButton.addEventListener('click', () => startEditingTask(task));

        const removeButton = document.createElement('button');
        removeButton.className = 'btn btn-danger';
        removeButton.type = 'button';
        removeButton.textContent = 'Excluir';
        removeButton.addEventListener('click', () => removeTask(task.id));

        content.appendChild(title);
        content.appendChild(description);

        item.appendChild(content);
        actions.appendChild(editButton);
        actions.appendChild(removeButton);
        item.appendChild(actions);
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

    if (editingTaskId) {
        const task = tasks.find(item => item.id === editingTaskId);

        if (task) {
            task.title = title;
            task.description = description;
        }
    } else {
        tasks.push(createTask(title, description));
    }

    saveTasks();
    renderTasks();
    cancelEditing();
});

cancelButton.addEventListener('click', cancelEditing);

renderTasks();
