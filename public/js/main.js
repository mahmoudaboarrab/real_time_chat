const socket = io();

const usernameContainer = document.getElementById('username-container');
const chatContainer = document.getElementById('chat-container');
const usernameInput = document.getElementById('username-input');
const joinBtn = document.getElementById('join-btn');
const form = document.getElementById('chat-form');
const input = document.getElementById('message-input');
const messagesContainer = document.getElementById('messages');
const usersList = document.getElementById('users-list');

// 1. دخول الشات
joinBtn.addEventListener('click', () => {
    const username = usernameInput.value.trim();
    if (username) {
        socket.emit('user:join', { username });
        usernameContainer.style.display = 'none';
        chatContainer.style.display = 'flex';
    }
});

// 2. إرسال رسالة
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value) {
        socket.emit('chat:message', {
            text: input.value,
            time: Date.now()
        });
        input.value = '';
    }
});

// 3. استقبال رسالة
socket.on('chat:message', (data) => {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('msg');
    msgDiv.innerHTML = `<strong>${data.username || 'مجهول'}:</strong> ${data.text}`;
    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
});

// 4. استقبال رسائل النظام (دخول وخروج)
socket.on('system:message', (text) => {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('system-msg');
    msgDiv.textContent = text;
    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
});

// 5. تحديث قائمة المتصلين
socket.on('users:list', (users) => {
    usersList.innerHTML = '';
    users.forEach(user => {
        const li = document.createElement('li');
        li.textContent = user;
        usersList.appendChild(li);
    });
});