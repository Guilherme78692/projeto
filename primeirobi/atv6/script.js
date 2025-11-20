const input = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const list = document.getElementById('taskList');

function addTask() {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement('li'); 
  li.textContent = text;                   
  list.appendChild(li);                    

  input.value = '';                        
  input.focus();
}

addButton.addEventListener('click', addTask);
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});


list.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    e.target.remove(); 
  }
});
