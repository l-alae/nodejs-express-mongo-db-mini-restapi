const tasksList = document.getElementById('tasks');
const taskForm = document.getElementById('taskForm');
const taskText = document.getElementById('taskText');

async function loadTasks() {
  tasksList.innerHTML = '<li>Chargement...</li>';
  const res = await fetch('/api/tasks');
  const tasks = await res.json();
  if (!Array.isArray(tasks)) { tasksList.innerHTML = '<li>Erreur lors du chargement</li>'; return; }
  tasksList.innerHTML = '';
  tasks.forEach(t => {
    const li = document.createElement('li');
    li.className = 'task' + (t.done ? ' done' : '');
    li.innerHTML = `
      <div class="left">
        <input type="checkbox" ${t.done ? 'checked' : ''} data-id="${t._id}">
        <div class="text">${escapeHtml(t.text)}</div>
      </div>
      <div class="right">
        <button data-id="${t._id}">Supprimer</button>
      </div>
    `;
    tasksList.appendChild(li);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

taskForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = taskText.value.trim();
  if (!text) return alert('Veuillez saisir une tâche');
  await fetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });
  taskText.value = '';
  loadTasks();
});

tasksList.addEventListener('change', async (e) => {
  if (e.target.tagName !== 'INPUT') return;
  const id = e.target.dataset.id;
  const done = e.target.checked;
  await fetch(`/api/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done })
  });
  loadTasks();
});

tasksList.addEventListener('click', async (e) => {
  if (e.target.tagName !== 'BUTTON') return;
  const id = e.target.dataset.id;
  if (!confirm('Supprimer cette tâche ?')) return;
  await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
  loadTasks();
});

loadTasks();
