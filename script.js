let todoList = JSON.parse(localStorage.getItem("todos")) || [];
displayItems();

function addTodo() {
  const inputElement = document.querySelector('#todo-input');
  const dateElement = document.querySelector('#todo-date');
  const todoItem = inputElement.value.trim();
  const todoDate = dateElement.value;

  if (!todoItem || !todoDate) {
    alert("Please enter both task and date 🐱");
    return;
  }

  todoList.push({
    item: todoItem,
    dueDate: new Date(todoDate).toLocaleDateString('en-GB')
  });

  inputElement.value = '';
  dateElement.value = '';
  saveAndDisplay();
}

function deleteTodo(index) {
  todoList.splice(index, 1);
  saveAndDisplay();
}

function saveAndDisplay() {
  localStorage.setItem("todos", JSON.stringify(todoList));
  displayItems();
}

function displayItems() {
  const container = document.querySelector('.todo-container');
  if (todoList.length === 0) {
    container.innerHTML = "<p style='text-align:center;color:gray;'>No tasks yet ✨</p>";
    return;
  }

  container.innerHTML = todoList.map((todo, i) => `
    <span>${todo.item}</span>
    <span>${todo.dueDate}</span>
    <button class='btn-delete' onclick="deleteTodo(${i})">Delete</button>
  `).join('');
}

function toggleTheme() {
  document.body.classList.toggle('dark');

  const isDark = document.body.classList.contains('dark');
  document.getElementById('theme-toggle').innerText = isDark ? '🌞 Light Mode' : '🌙 Dark Mode';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

window.onload = () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    document.getElementById('theme-toggle').innerText = '🌞 Light Mode';
  }
};