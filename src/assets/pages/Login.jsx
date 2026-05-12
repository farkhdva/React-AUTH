import React from 'react'
import { useState } from 'react'
import { login } from '../../auth/auth'
import Home from './Home'
import { useNavigate } from 'react-router-dom'

function Login() {
	const [username, setUsername] = React.useState('')
	const [password, setPassword] = React.useState('')
	const navigate = useNavigate()

	const handleSubmit = (e) => {
		e.preventDefault()
		login(username, password)
	}


  return (
	<div className='auth-container'>
	  <form className='auth-card' onSubmit={handleSubmit}>
		<h2>Login</h2>
		<input type="text" placeholder='Username' value={username} onChange={(e) => setUsername(e.target.value)} />
		<input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
		<button type='submit'>Login</button>
		<p>Don't have an account? <a href='/register'>Register</a></p>
	  </form>
	</div>
  )
  if (username && password) {
	return <Home />
	
  }
}

export default Login