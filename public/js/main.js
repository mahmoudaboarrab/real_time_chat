const socket = io();

const form = document.getElementById('chat-form');
const input = document.getElementById('message-input');
const messagesContainer = document.getElementById('messages');

// عند إرسال رسالة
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

// عند استقبال رسالة
socket.on('chat:message', (data) => {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('msg');
    msgDiv.textContent = data.text; // حالياً بنعرض النص بس
    messagesContainer.appendChild(msgDiv);
    
    // النزول لآخر رسالة
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
});
