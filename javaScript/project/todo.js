// Simple To-Do List functionality for todo.html

document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('inp');
    const addBtn = document.getElementById('Add-task');
    const todoList = document.getElementById('todo-list');

    // Add task on button click or Enter key
    function addTask() {
        const taskText = input.value.trim();
        if (taskText === '') return; 

        const li = document.createElement('li');
        li.textContent = taskText;

        // Complete task on click
        li.addEventListener('click', function() {
            li.classList.toggle('completed');
        });

        // Delete button
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            li.remove();
        });
        li.appendChild(delBtn);

        todoList.appendChild(li);
        input.value = '';
        input.focus();
    }

    addBtn.addEventListener('click', addTask);
    input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') addTask();
    });
});
