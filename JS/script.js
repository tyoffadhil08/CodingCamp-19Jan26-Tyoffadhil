const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoDate = document.getElementById('todo-date');
const todoList = document.getElementById('todo-list');
const filterOption = document.getElementById('filter-todo');
const emptyMsg = document.getElementById('empty-msg');
const todoTable = document.getElementById('todo-table');

// Event Listeners
todoForm.addEventListener('submit', addTodo);
todoList.addEventListener('click', handleAction);
filterOption.addEventListener('change', filterTodo);
document.getElementById('delete-all-btn').addEventListener('click', () => {
    if (confirm("Are you sure you want to delete all tasks?")) {
        todoList.innerHTML = "";
        updateUI();
    }
});

/**
 * Updates Progress Bar and Empty State Message
 */
function updateUI() {
    const rows = todoList.querySelectorAll('tr');
    const completed = todoList.querySelectorAll('tr.completed-row').length;
    const total = rows.length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    // Update Progress Bar
    const progressFill = document.getElementById('progress-fill');
    progressFill.style.width = percent + "%";
    progressFill.setAttribute('aria-valuenow', percent);
    
    document.getElementById('progress-text').innerText = percent + "% Completed";
    document.getElementById('task-count').innerText = `${completed}/${total} Tasks`;

    // Toggle Empty Message
    if (total === 0) {
        emptyMsg.classList.remove('hidden');
        todoTable.classList.add('hidden');
    } else {
        emptyMsg.classList.add('hidden');
        todoTable.classList.remove('hidden');
    }
}

/**
 * Adds a new task row to the table
 */
function addTodo(e) {
    e.preventDefault();
    
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${todoInput.value}</td>
        <td>${todoDate.value}</td>
        <td class="status-cell">Pending</td>
        <td class="action-buttons">
            <button class="complete-btn" title="Complete task">✓</button>
            <button class="trash-btn" title="Delete task">X</button>
        </td>
    `;
    
    todoList.appendChild(row);
    todoForm.reset();
    updateUI();
}

/**
 * Handles Delete and Complete actions
 */
function handleAction(e) {
    const item = e.target;
    const row = item.closest('tr');
    
    if (!row) return;

    if (item.classList.contains('trash-btn')) {
        row.remove();
    }

    if (item.classList.contains('complete-btn')) {
        row.classList.toggle('completed-row');
        const statusCell = row.querySelector('.status-cell');
        statusCell.innerText = row.classList.contains('completed-row') ? 'Completed' : 'Pending';
    }
    
    updateUI();
}

/**
 * Filters rows based on completion status
 */
function filterTodo(e) {
    const rows = todoList.querySelectorAll('tr');
    const filterValue = e.target.value;

    rows.forEach(row => {
        const isComp = row.classList.contains('completed-row');
        switch (filterValue) {
            case "all":
                row.style.display = "table-row";
                break;
            case "completed":
                row.style.display = isComp ? "table-row" : "none";
                break;
            case "uncompleted":
                row.style.display = !isComp ? "table-row" : "none";
                break;
        }
    });
}

/**
 * Sorts the table by column index
 */
function sortList(idx) {
    const rows = Array.from(todoList.querySelectorAll('tr'));
    if (rows.length === 0) return;

    const sorted = rows.sort((a, b) => {
        return a.cells[idx].innerText.localeCompare(b.cells[idx].innerText);
    });
    
    todoList.append(...sorted);
}

// Initial UI check
updateUI();