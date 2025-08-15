
const socket = io({ autoConnect: false });

const statusEl = document.getElementById('status');
const joinSection = document.getElementById('joinSection');
const chatSection = document.getElementById('chatSection');
const usersEl = document.getElementById('users');
const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');
const typingEl = document.getElementById('typing');
const joinForm = document.getElementById('joinForm');
const nameInput = document.getElementById('name');

function setStatus(text) { statusEl.textContent = text; }

// Join flow
joinForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  if (!name) return;
  socket.connect();
  socket.emit('join', name);
  joinSection.classList.add('hidden');
  chatSection.classList.remove('hidden');
  input.focus();
});

// Socket lifecycle
socket.on('connect', () => setStatus('Connected'));
socket.on('disconnect', () => setStatus('Disconnected'));

// System messages
socket.on('system', (text) => {
  addMessage({ user: 'System', text, time: new Date().toISOString(), system: true });
});

// Online users
socket.on('users', (list) => {
  usersEl.innerHTML = '';
  list.forEach(name => {
    const li = document.createElement('li');
    li.textContent = name;
    usersEl.appendChild(li);
  });
});

// Chat messages
socket.on('chat', (msg) => addMessage(msg));

function addMessage(msg) {
  const li = document.createElement('li');
  li.className = 'msg' + (msg.system ? ' system' : (msg.user === nameInput.value ? ' self' : ''));
  const time = new Date(msg.time).toLocaleTimeString();
  li.innerHTML = `<div class="meta">${msg.user} • ${time}</div><div>${escapeHtml(msg.text)}</div>`;
  messages.appendChild(li);
  messages.scrollTop = messages.scrollHeight;
}

// Send message
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (input.value.trim()) {
    socket.emit('chat', input.value.trim());
    input.value = '';
    socket.emit('typing', false);
  }
});

// Typing indicator
let typingTimeout;
input.addEventListener('input', () => {
  socket.emit('typing', input.value.length > 0);
  clearTimeout(typingTimeout);
  typingTimeout = setTimeout(() => socket.emit('typing', false), 1000);
});

socket.on('typing', ({ user, isTyping }) => {
  typingEl.textContent = isTyping ? `${user} is typing...` : '';
});

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'
  }[m]));
}
