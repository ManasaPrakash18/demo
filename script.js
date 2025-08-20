const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    // Load tasks from localStorage
    window.onload = () => {
      const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
      savedTasks.forEach(task => addTask(task.text, task.completed));
    };

    function addTask(text = taskInput.value, completed = false) {
      if (text === '') return;

      const li = document.createElement('li');
      li.textContent = text;
      if (completed) li.classList.add("completed");

      // Toggle complete on click
      li.addEventListener('click', () => {
        li.classList.toggle("completed");
        saveTasks();
      });

      // Delete button
      const delBtn = document.createElement('button');
      delBtn.textContent = "X";
      delBtn.classList.add("delete");
      delBtn.onclick = (e) => {
        e.stopPropagation(); // prevent marking complete
        li.remove();
        saveTasks();
      };

      li.appendChild(delBtn);
      taskList.appendChild(li);
      taskInput.value = '';
      saveTasks();
    }

    // Save tasks to localStorage
    function saveTasks() {
      const tasks = [];
      document.querySelectorAll('#taskList li').forEach(li => {
        tasks.push({ text: li.firstChild.textContent, completed: li.classList.contains("completed") });
      });
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }