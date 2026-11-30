import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import '@pharo/design-system/tokens.css';
import '@pharo/design-system/styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
