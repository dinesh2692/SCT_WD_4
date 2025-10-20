document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const taskDateInput = document.getElementById('task-date');
    const taskTimeInput = document.getElementById('task-time');
    const addTaskBtn = document.getElementById('add-btn');
    const taskList = document.getElementById('task-list');

    // Function to add a new task
    function addTask() {
        const taskText = taskInput.value.trim();
        const taskDate = taskDateInput.value;
        const taskTime = taskTimeInput.value;

        if (taskText === '') {
            alert('Please enter a task description.');
            return;
        }

        // Create the list item element
        const li = document.createElement('li');

        // Create the main content area for the task
        const taskDetails = document.createElement('div');
        taskDetails.classList.add('task-details');

        const taskTextSpan = document.createElement('span');
        taskTextSpan.textContent = taskText;
        taskDetails.appendChild(taskTextSpan);

        // Add date and time if provided
        if (taskDate || taskTime) {
            const metaDiv = document.createElement('div');
            metaDiv.classList.add('task-meta');
            metaDiv.textContent = `${taskDate} ${taskTime}`.trim();
            taskDetails.appendChild(metaDiv);
        }

        li.appendChild(taskDetails);

        // Create the buttons container
        const buttonsDiv = document.createElement('div');
        buttonsDiv.classList.add('buttons');

        // Create Edit button
        const editBtn = document.createElement('button');
        editBtn.innerHTML = '&#9998;'; // Pencil icon
        editBtn.onclick = function() {
            editTask(taskTextSpan, metaDiv);
        };
        buttonsDiv.appendChild(editBtn);

        // Create Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.innerHTML = '&#10006;'; // Cross icon
        buttonsDiv.appendChild(deleteBtn);

        li.appendChild(buttonsDiv);
        taskList.appendChild(li);

        // Clear input fields
        taskInput.value = '';
        taskDateInput.value = '';
        taskTimeInput.value = '';
    }

    // Function to handle clicks on the task list (completion, deletion)
    taskList.addEventListener('click', function(e) {
        // Mark as completed
        if (e.target.tagName === 'LI' || e.target.parentElement.classList.contains('task-details')) {
             const li = e.target.closest('li');
             li.classList.toggle('completed');
        }
        // Handle deletion
        else if (e.target.innerHTML === '✖') { // Check for delete button
            e.target.parentElement.parentElement.remove();
        }
    });
    
    // Function to edit a task
    function editTask(taskTextSpan, metaDiv) {
        const currentText = taskTextSpan.textContent;
        const newText = prompt("Edit your task:", currentText);

        if (newText !== null && newText.trim() !== '') {
            taskTextSpan.textContent = newText.trim();
        }
    }

    // Event listener for the Add button
    addTaskBtn.addEventListener('click', addTask);

    // Allow adding tasks by pressing "Enter"
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});