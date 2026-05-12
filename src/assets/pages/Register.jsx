import React from 'react'
import { useState } from 'react'
import { register } from '../../auth/auth'

function Register() {
	const [username, setUsername] = React.useState('')
	const [email, setEmail] = React.useState('')
	const [password, setPassword] = React.useState('')
	const handleSubmit = (e) => {
		e.preventDefault()
		register(username, email, password)
		window.location.href = '/login'
	}

	return (
		<div className='auth-container'>
			<form className='auth-card' onSubmit={handleSubmit}>
				<h2>Register</h2>
				<input type="text" placeholder='Username' value={username} onChange={(e) => setUsername(e.target.value)} />
				<input type="email" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
				<input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
				<button type='submit'>Register</button>
				<p>Already have an account? <a href='/login'>Login</a></p>
			</form>
		</div>
	)
}

export default Register