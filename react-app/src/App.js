import React, { useState, useEffect } from 'react';

function App() {
  const [apiMessage, setApiMessage] = useState('Loading...');
  const [wsMessage, setWsMessage] = useState('Connecting to WebSocket...');

  useEffect(() => {
    // Fetch data from the Dotnet API
    // The '/api' path will be routed by the Ingress to the dotnet-api-service
    fetch('/api/data')
      .then(res => res.json())
      .then(data => setApiMessage(data.message))
      .catch(() => setApiMessage('Failed to fetch from API'));

    // Connect to the WebSocket service
    // The '/ws' path will be routed by the Ingress
    const ws = new WebSocket(`ws://${window.location.host}/ws`);
    ws.onopen = () => setWsMessage('WebSocket Connected!');
    ws.onmessage = (event) => setWsMessage(`Message from WS: ${event.data}`);
    ws.onclose = () => setWsMessage('WebSocket Disconnected');

    return () => ws.close(); // Cleanup on component unmount
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>React Dashboard</h1>
      <p><strong>API says:</strong> {apiMessage}</p>
      <p><strong>WS says:</strong> {wsMessage}</p>
    </div>
  );
}

export default App;
