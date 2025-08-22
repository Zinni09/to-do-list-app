const todoform = document.querySelector('form');
// returns the first element within the document that matches the specified selector or group of selectors.
// if no matchis found null is returned

const todoInput = document.getElementById('todo-input');
const todoListUL = document.getElementById('todo-list');
// document interface returns an element object representing the element whose id property matches the specified string.


let allTODOs = getTodos(); // initializes an array with the todos retrieved from local storage
updateTodoList(); // updates the todo list with the todos retrieved from local storage

todoform.addEventListener('submit', function(e) {
    e.preventDefault(); // prevents the default action of the event from being triggered
    addTodo();
})


function addTodo() {
    const todoText = todoInput.value.trim(); // removes whitespace from both ends of a string
    if (todoText.length > 0) {
        const todoObject = {
            text: todoText,
            completed: false // initializes the completed property to false
        }
        allTODOs.push(todoObject); // adds a new element to the end of an array
        updateTodoList();
        saveTodos(); // saves the todos to local storage
        todoInput.value = ''; // sets the value of the input field to an empty string   
    }

}



function updateTodoList() {
    todoListUL.innerHTML = ''; // clears the current list
    allTODOs.forEach((todo, todoIndex) => {
        todoItem = createTodoItem(todo, todoIndex);
        todoListUL.append(todoItem); // appends a new child element to the end of the list
    });
}

function createTodoItem(todo, todoIndex) {
    const todoLI = document.createElement('li');
    todoLI.className = 'todo'; // sets the class name of the element

    // create Shoelace checkbox
    const checkbox = document.createElement('sl-checkbox');
    checkbox.checked = todo.completed; // sets the checked property of the checkbox to the completed property of the todo object
    checkbox.addEventListener('sl-change', () => {
        allTODOs[todoIndex].completed = checkbox.checked;
        saveTodos(); // saves the todos to local storage
        todoLI.classList.toggle('completed', checkbox.checked);
    });

    // create text label
    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;

    // create Shoelace delete button
    const deleteButton = document.createElement('sl-icon-button');
    deleteButton.setAttribute('name', 'trash'); // shoelace built-in trash icon
    deleteButton.setAttribute('label', 'Delete');
    deleteButton.addEventListener('click', () => {
        deleteTodo(todoIndex);
    });

    // apply completed state if true
    if (todo.completed) {
        todoLI.classList.add('completed');
    }

    // assemble
    todoLI.appendChild(checkbox);
    todoLI.appendChild(span);
    todoLI.appendChild(deleteButton);

    return todoLI;
}

function deleteTodo(todoIndex) {
    allTODOs = allTODOs.filter((_, index) => index !== todoIndex); // filters out the todo item to be deleted
    saveTodos();
    updateTodoList(); // updates the todo list after deletion
}

function saveTodos() {
    const todoJson = JSON.stringify(allTODOs); // converts the array to a JSON string
    localStorage.setItem('todos', todoJson); // saves the todos to local storage
}

function getTodos() {
    const todoJson = localStorage.getItem('todos') || "[]";
    return JSON.parse(todoJson);
}
