
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; 

// Basic Tailwind animation classes
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-15px); }
  }
  .animate-fade-in {
    animation: fadeIn 0.3s ease-out forwards;
  }
  .animate-shake {
    animation: shake 0.4s ease-in-out;
  }
  .animate-float-1 {
    animation: float 3s ease-in-out infinite;
  }
  .animate-float-2 {
    animation: float 3.5s ease-in-out infinite -0.5s;
  }
  .animate-float-3 {
    animation: float 4s ease-in-out infinite -1s;
  }
`;
document.head.appendChild(style);

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
