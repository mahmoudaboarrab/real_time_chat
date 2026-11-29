const socket = io();

const usernameContainer = document.getElementById('username-container');
const chatContainer = document.getElementById('chat-container');
const usernameInput = document.getElementById('username-input');
const roomInput = document.getElementById('room-input'); // جديد
const joinBtn = document.getElementById('join-btn');
const form = document.getElementById('chat-form');
const input = document.getElementById('message-input');
const messagesContainer = document.getElementById('messages');
const usersList = document.getElementById('users-list');
const currentRoomDisplay = document.getElementById('current-room-display'); // جديد

let currentRoom = ''; // متغير عشان نحفظ اسم الغرفة

// 1. دخول الشات
joinBtn.addEventListener('click', () => {
    const username = usernameInput.value.trim();
    const room = roomInput.value.trim() || 'عام'; // لو مكتبش غرفة، يدخل "عام"
    
    if (username) {
        currentRoom = room;
        currentRoomDisplay.textContent = room; // عرض اسم الغرفة في الشات
        socket.emit('user:join', { username, room }); // بعت الغرفة للسيرفر
        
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
            room: currentRoom, // بعت الرسالة للغرفة اللي إنت فيها
            time: Date.now()
        });
        input.value = '';
    }
});

// 3. استقبال رسالة (آمن ضد XSS وفيه وقت)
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

// 4. رسائل النظام
socket.on('system', ({ text }) => {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('system-msg');
    msgDiv.textContent = text;
    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
});

// 5. تحديث قائمة المتصلين (هتستقبل بس بتوع الغرفة اللي إنت فيها)
socket.on('users:list', (users) => {
    usersList.innerHTML = '';
    users.forEach(user => {
        const li = document.createElement('li');
        li.textContent = user;
        usersList.appendChild(li);
    });
});
