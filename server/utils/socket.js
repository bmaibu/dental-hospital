const { Server } = require('socket.io');

let io;

module.exports = {
  init: (httpServer) => {
    io = new Server(httpServer, {
      cors: {
        origin: "*", // allow all origins for now
        methods: ["GET", "POST", "PUT", "DELETE"]
      }
    });
    return io;
  },
  getIO: () => {
    if (!io) {
      throw new Error('Socket.io not initialized!');
    }
    return io;
  },
  emitEvent: (eventName, data) => {
    if (io) {
      io.emit(eventName, data);
    }
  }
};
