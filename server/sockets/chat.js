module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log(`User connected: ${socket.id}`);

        // استقبال رسالة وبعتها لكل المتصلين
        socket.on('chat:message', (data) => {
            io.emit('chat:message', data);
        });

        // عند خروج المستخدم
        socket.on('disconnect', () => {
            console.log(`User disconnected: ${socket.id}`);
        });
    });
};
