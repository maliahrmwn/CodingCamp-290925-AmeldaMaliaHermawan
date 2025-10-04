document.addEventListener("DOMContentLoaded", () => {
  const todoForm = document.getElementById("todoForm");
  const todoInput = document.getElementById("todoInput");
  const dateInput = document.getElementById("dateInput");
  const todoList = document.getElementById("todoList");
  const filterInput = document.getElementById("filterInput");

  // Tambah To-Do
  todoForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const task = todoInput.value.trim();
    const date = dateInput.value;

    // Validasi input
    if (task === "" || date === "") {
      alert("Please fill in both task and date!");
      return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
      ${task} <span>${date}</span>
      <button class="delete-btn">Delete</button>
    `;

    // Hapus To-Do
    li.querySelector(".delete-btn").addEventListener("click", function() {
      li.remove();
    });

    todoList.appendChild(li);

    // Reset form
    todoInput.value = "";
    dateInput.value = "";
  });

  // Filter To-Do
  filterInput.addEventListener("keyup", function() {
    const text = filterInput.value.toLowerCase();
    const items = todoList.getElementsByTagName("li");

    Array.from(items).forEach(function(item) {
      const task = item.textContent.toLowerCase();
      if (task.indexOf(text) != -1) {
        item.style.display = "flex";
      } else {
        item.style.display = "none";
      }
    });
  });
});
