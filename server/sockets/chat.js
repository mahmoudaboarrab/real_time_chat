// socket.id -> { username, room }
const users = new Map();

const cleanRoom = (value) =>
    String(value ?? '').trim().toLowerCase().slice(0, 30) || 'general';

module.exports = (io) => {
    const usersInRoom = (room) =>
        Array.from(users.values())
            .filter((u) => u.room === room)
            .map((u) => u.username);

    const broadcastUsers = (room) => {
        io.to(room).emit('users:list', usersInRoom(room));
    };

    const sendSystem = (room, text) => {
        io.to(room).emit('system', { text, time: Date.now() });
    };

    io.on('connection', (socket) => {
        console.log(`User connected: ${socket.id}`);

        socket.on('user:join', (payload) => {
            if (users.has(socket.id)) return; // دخل قبل كده

            const username = String(payload?.username ?? '').trim().slice(0, 20);
            if (!username) return;
            const room = cleanRoom(payload?.room);

            users.set(socket.id, { username, room });
            socket.join(room);

            sendSystem(room, `${username} joined the room`);
            broadcastUsers(room);
        });

        socket.on('chat:message', (data) => {
            const user = users.get(socket.id);
            if (!user) return;

            const text = String(data?.text ?? '').trim().slice(0, 500);
            if (!text) return;

            // الغرفة من السيرفر، مش من اللي العميل بعته
            io.to(user.room).emit('chat:message', {
                user: user.username,
                text,
                time: Date.now(),
            });
        });

        socket.on('disconnect', () => {
            console.log(`User disconnected: ${socket.id}`);
            const user = users.get(socket.id);
            users.delete(socket.id);

            if (user) {
                sendSystem(user.room, `${user.username} left the room`);
                broadcastUsers(user.room);
            }
        });
    });
};