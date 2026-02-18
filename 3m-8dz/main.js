const input = document.getElementById('input');
const add = document.getElementById('add');
const list = document.getElementById('list');

let taskList = localStorage.getItem('tasks')
    ? JSON.parse(localStorage.getItem('tasks'))
    : [];

renderList();

function addTask() {
    taskList = [
        {
            text: input.value,
            id: Math.random() * 1000,
            checked: false,
            important: false
        },
        ...taskList
    ];
    localStorage.setItem('tasks', JSON.stringify(taskList));
    renderList();
}

function deleteTask(id) {
    taskList = taskList.filter(item => item.id !== id);
    localStorage.setItem('tasks', JSON.stringify(taskList));
    renderList();
}

function renderList() {
    list.innerHTML = ``;

    taskList.forEach(item => {

        const li = document.createElement('li');
        const span = document.createElement('span');
        const checkbox = document.createElement('input');
        const btn = document.createElement('button');
        const importantBtn = document.createElement('button');
        const checkMark = document.createElement('span'); 

        span.textContent = item.text;
        btn.textContent = 'delete';
        importantBtn.textContent = 'important';
        importantBtn.style.display = 'none';

        checkbox.type = 'checkbox';
        checkbox.checked = item.checked;

        checkMark.textContent = ' ✔';
        checkMark.style.color = 'green';
        checkMark.style.display = item.checked ? 'inline' : 'none';

        checkbox.onchange = () => {
            taskList = taskList.map(task => {
                if (task.id === item.id) {
                    return {
                        ...task,
                        checked: !task.checked
                    }
                }
                return task;
            });
            localStorage.setItem('tasks', JSON.stringify(taskList));
            renderList();
        };

        function toggleImportant() {
            taskList = taskList.map(task => {
                if (task.id === item.id) {
                    return {
                        ...task,
                        important: !task.important
                    }
                }
                return task;
            });
            localStorage.setItem('tasks', JSON.stringify(taskList));
            renderList();
        }

        importantBtn.onclick = toggleImportant;
        span.onclick = toggleImportant;

        btn.onclick = () => {
            deleteTask(item.id);
        };

        if (item.checked) {
            span.style.textDecoration = 'line-through';
        }

        if (item.important) {
            li.style.backgroundColor = '#fff3cd';
            li.style.border = '2px solid orange';
            
        }

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(checkMark);  
        li.appendChild(importantBtn);
        li.appendChild(btn);

        list.appendChild(li);
    });
}

add.onclick = () => {
    if (input.value.trim().length > 0) {
        addTask();
        input.value = '';
    }
}
