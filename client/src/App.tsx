import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [status, setStatus] = useState<string>('Checking connection...');
  const [backendData, setBackendData] = useState<any>(null);

  useEffect(() => {
    checkBackend();
  }, []);

  const checkBackend = async () => {
    try {
      const response = await axios.get('http://localhost:8000/health');
      setStatus('Connected');
      setBackendData(response.data);
    } catch (error) {
      console.error(error);
      setStatus('Error connecting to backend');
    }
  };

  return (
    <div className="App">
      <h1>ScriptNova Frontend</h1>
      <div className="card">
        <h2>Backend Status: {status}</h2>
        {backendData && (
          <pre style={{ textAlign: 'left' }}>{JSON.stringify(backendData, null, 2)}</pre>
        )}
        <button onClick={checkBackend}>Recheck Connection</button>
      </div>
    </div>
  );
}

export default App;
