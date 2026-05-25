import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login({ onLogin }){
	const navigate = useNavigate();
	const [formData, setFormData] = useState({ username: '', password: '' });
	const [message, setMessage] = useState('');

	function handleChange(event) {
		const { name, value } = event.target;
		setFormData((currentData) => ({ ...currentData, [name]: value }));
	}

	async function handleSubmit(event) {
		event.preventDefault();
		setMessage('');

		try {
			const response = await fetch('http://localhost:5000/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(formData),
			});
			const data = await response.json();

			if (!response.ok) {
				setMessage(data.message || 'Login failed');
				return;
			}

			onLogin(data.user);
			navigate('/dashboard');
		} catch (error) {
			setMessage('Failed to connect to backend');
		}
	}

	return(
		<form className="mx-auto mt-10 flex max-w-md flex-col gap-4 rounded bg-white p-6 text-center shadow" onSubmit={handleSubmit}>
			<h2 className="text-2xl font-bold text-blue-600">Login here</h2>
			<input className="rounded border p-3 text-center" type="text" name="username" value={formData.username} onChange={handleChange} placeholder="Username" autoComplete="username" required />
			<input className="rounded border p-3 text-center" type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" autoComplete="current-password" required />
			<button className="rounded bg-blue-600 px-4 py-2 text-white" type="submit">Login</button>
			{message && <p className="text-red-600">{message}</p>}
			<p className="text-gray-600">If you don't have an account, <Link className="text-blue-600" to="/register">Register here</Link></p>
		</form>
		)
}
