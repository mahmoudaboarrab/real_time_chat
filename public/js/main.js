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

// 3. استقبال رسالة (بعد تعديل إبراهيم - آمن ضد XSS وفيه وقت)
socket.on('chat:message', (data) => {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('msg');

    const strong = document.createElement('strong');
    strong.textContent = `${data.user}: `;

    const text = document.createElement('span');
    text.textContent = data.text;

    const time = document.createElement('small');
    time.textContent = ' ' + new Date(data.time).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

    msgDiv.append(strong, text, time);
    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
});

// 4. رسائل النظام (بعد تعديل إبراهيم)
socket.on('system', ({ text }) => {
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
