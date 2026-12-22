const form = document.getElementById("assignment-form");
const list = document.getElementById("assignment-list");

let assignments = [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const course = document.getElementById("course").value.trim();
  const dueDate = document.getElementById("due-date").value;
  const priority = document.getElementById("priority").value;

  if (!title || !dueDate) return;

  assignments.push({ title, course, dueDate, priority });
  renderAssignments();
  form.reset();
});

function renderAssignments() {
  list.innerHTML = "";
  assignments.forEach((a) => {
    const li = document.createElement("li");
    const badgeClass = `badge-${a.priority.toLowerCase()}`;
    li.innerHTML = `<span><strong>${a.title}</strong> (${a.course}) — Due: ${a.dueDate}</span><span class="badge ${badgeClass}">${a.priority}</span>`;
    list.appendChild(li);
  });
}
}
