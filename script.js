// Array to store todos
let todos = [];

// Get DOM elements
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const todoCount = document.getElementById("todoCount");

// Function to update the todo count displayy
function updateTodoCount() {
    const count = todos.length;
    todoCount.textContent = `${count} ${count === 1 || count === 0 ? "todo" : "todos"}`;
}

// Function to render all todoss
function renderTodos() {
    // Clear the todo list
    todoList.innerHTML = "";

    // If no todos, show empty message
    if (todos.length === 0) {
        todoList.innerHTML =
            '<div class="empty-message">No todos yet. Add one above!</div>';
        updateTodoCount();
        return;
    }

    // Create and append each todo item
    todos.forEach((todo, index) => {
        const todoItem = createTodoElement(todo, index);
        todoList.appendChild(todoItem);
    });

    updateTodoCount();
}

// Function to create a todo element
function createTodoElement(todo, index) {
    // Create the main todo item container
    const todoItem = document.createElement("div");
    todoItem.className = "todo-item";
    todoItem.setAttribute("data-index", index);

    // Create the text elementt
    const todoText = document.createElement("span");
    todoText.className = "todo-text";
    todoText.textContent = todo.text;

    // Create buttons container
    const buttonsContainer = document.createElement("div");
    buttonsContainer.className = "todo-buttons";

    // Create Edit button
    const editBtn = document.createElement("button");
    editBtn.className = "btn edit-btn";
    editBtn.textContent = "Edit";
    editBtn.onclick = () => editTodo(index);

    // Create Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deleteTodo(index);

    // Append elements
    buttonsContainer.appendChild(editBtn);
    buttonsContainer.appendChild(deleteBtn);
    todoItem.appendChild(todoText);
    todoItem.appendChild(buttonsContainer);

    return todoItem;
}

// Function to add a new todo
function addTodo() {
    const text = todoInput.value.trim();

    // Check if input is not empty
    if (text === "") {
        alert("Please enter a todo!");
        return;
    }

    // Create new todo object
    const newTodo = {
        text: text,
        id: Date.now(), // Simple ID using timestamp
    };

    // Add to array
    todos.push(newTodo);

    // Clear input
    todoInput.value = "";

    // Re-render todos
    renderTodos();
}

// Function to delete a todo
function deleteTodo(index) {
    // Confirm deletion
    todos.splice(index, 1);

    // Re-render todos
    renderTodos();
}

// Function to edit a todo
function editTodo(index) {
    const todoItem = document.querySelector(`[data-index="${index}"]`);
    const todoText = todoItem.querySelector(".todo-text");
    const buttonsContainer = todoItem.querySelector(".todo-buttons");
    const currentText = todos[index].text;

    // Create input field
    const input = document.createElement("input");
    input.type = "text";
    input.className = "todo-input-edit";
    input.value = currentText;
    input.maxLength = 100;

    // Create Save button
    const saveBtn = document.createElement("button");
    saveBtn.className = "btn save-btn";
    saveBtn.textContent = "Save";

    // Create Cancel button
    const cancelBtn = document.createElement("button");
    cancelBtn.className = "btn cancel-btn";
    cancelBtn.textContent = "Cancel";

    // Replace text with input
    todoText.replaceWith(input);

    // Clear buttons and add Save/Cancel
    buttonsContainer.innerHTML = "";
    buttonsContainer.appendChild(saveBtn);
    buttonsContainer.appendChild(cancelBtn);

    // Focus on input
    input.focus();
    input.select();

    // Save function
    const saveTodo = () => {
        const newText = input.value.trim();

        if (newText === "") {
            alert("Todo cannot be empty!");
            input.focus();
            return;
        }

        // Update the todo in array
        todos[index].text = newText;

        // Re-render todos
        renderTodos();
    };

    // Cancel function
    const cancelEdit = () => {
        renderTodos();
    };

    // Event listeners
    saveBtn.onclick = saveTodo;
    cancelBtn.onclick = cancelEdit;

    // Save on Enter key
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            saveTodo();
        }
    });

    // Cancel on Escape key
    input.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            cancelEdit();
        }
    });
}

// Event listeners
addBtn.addEventListener("click", addTodo);

// Add todo on Enter key press
todoInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});

// Initialize the app
renderTodos();
