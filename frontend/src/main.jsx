import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import './index.css';
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
        <Toaster position="top-right" gutter={10} toastOptions={{
        duration: 3500,
        style: {
          background: 'rgba(17, 20, 33, 0.92)',
          color: '#e2e8f0',
          border: '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(16px)',
          borderRadius: '14px',
          fontSize: '14px',
          padding: '12px 14px'
        },
        success: {
          iconTheme: {
            primary: '#34d399',
            secondary: '#06070d'
          }
        },
        error: {
          iconTheme: {
            primary: '#fb7185',
            secondary: '#06070d'
          }
        }
      }} />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>);
