import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { setAuthToken } from './services/api';
import './index.css';

// If user info exists in localStorage, set the auth token for API
const userInfo = localStorage.getItem('userInfo');
if (userInfo) {
	try {
		const data = JSON.parse(userInfo);
		if (data.token) setAuthToken(data.token);
	} catch (e) {
		// ignore invalid JSON
	}
}

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
	<React.StrictMode>
		<App />
	</React.StrictMode>
);
