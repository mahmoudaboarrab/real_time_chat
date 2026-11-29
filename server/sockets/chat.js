const users = new Map(); // socket.id -> username

module.exports = (io) => {
    const broadcastUsers = () => {
        io.emit('users:list', Array.from(users.values()));
    };

    io.on('connection', (socket) => {
        console.log(`User connected: ${socket.id}`);

        socket.on('user:join', (payload) => {
            const raw = typeof payload === 'string' ? payload : payload?.username;
            const username = String(raw || '').trim().slice(0, 20);
            if (!username) return;

            users.set(socket.id, username);
            io.emit('system', { text: `${username} joined the chat`, time: Date.now() });
            broadcastUsers();
        });

        socket.on('chat:message', (data) => {
    const user = users.get(socket.id);
    if (!user) return; // لسه ما دخلش الشات

    const text = String(data?.text ?? '').trim().slice(0, 500);
    if (!text) return; // رسالة فاضية

    io.emit('chat:message', { user, text, time: Date.now() });
});

        socket.on('disconnect', () => {
            console.log(`User disconnected: ${socket.id}`);
            const username = users.get(socket.id);
            users.delete(socket.id);

            if (username) {
                io.emit('system', { text: `${username} left the chat`, time: Date.now() });
                broadcastUsers();
            }
        });
    });
};