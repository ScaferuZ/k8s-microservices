const WebSocket = require('ws');

// Use port 8080
const wss = new WebSocket.Server({ port: 8080 });

console.log('WebSocket server started on port 8080');

wss.on('connection', ws => {
  console.log('Client connected');
  
  // Send a welcome message
  ws.send('Welcome! You are connected.');

  // Log messages from clients
  ws.on('message', message => {
    console.log(`Received message => ${message}`);
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});
