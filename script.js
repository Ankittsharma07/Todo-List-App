const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const emptyState = document.querySelector(".empty-state");

let tasks = JSON.parse(localStorage.getItem('todoTasks')) || [];

localStorage.setItem('todoTasks', JSON.stringify(tasks));


function renderTasks() {
    todoList.innerHTML = '';

    tasks.forEach((task, index) => {
        //create a div for each task
        const taskItem = document.createElement("div");
        taskItem.classList.add("todo-item");
        //if task is completed, add class list
        if (task.completed) {
            taskItem.classList.add("completed");
        }
        //create a task for HTML
        taskItem.innerHTML = `
            <div class="todo-content">
                <div class="custom-checkbox"></div>
                <span class="task-text">${task.text}</span>
            </div>
            <button class="delete-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
            </button>
        `;
        //click on checkbox -> complete toggle
        const checkbox = taskItem.querySelector(".custom-checkbox");
        checkbox.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            renderTasks();
        });

        //delete task
        const deleteButton = taskItem.querySelector(".delete-btn");
        deleteButton.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        //put into task list
        todoList.appendChild(taskItem);

    });
    if (tasks.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }

};

function saveTasks() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

//task add logic
addBtn.addEventListener("click", () => {
    const text = todoInput.value.trim();
    if (text !== '') {
        tasks.push({
            text,
            completed: false
        });
        todoInput.value = '';
        saveTasks();
        renderTasks();

    }
});


//task add using enter key

todoInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addBtn.click();
    }
})


renderTasks();