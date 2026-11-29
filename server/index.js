const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.json());

// استدعاء الـ Routes
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

// استدعاء Socket.io
require('./sockets/chat')(io);

// تشغيل السيرفر
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
