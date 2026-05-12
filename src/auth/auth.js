import { v4 as uuid } from 'uuid'

export const isAutentificate = () => {
	return localStorage.getItem('token') !== null
}

export const login = (username, password) => {
	const users = JSON.parse(localStorage.getItem('users'))
	const user = users.find((user) => {
		return user.username === username && user.password === password
	})
	if (user) {
		localStorage.setItem('token', user.id)
		localStorage.setItem('loginUser', JSON.stringify(user))
		window.location.href='/'
	}
}

export const register = (username, email, password) => {
	const users = JSON.parse(localStorage.getItem('users')) || []
	const newUser = {
		id: uuid(),
		username: username,
		email: email,
		password: password
	}
	users.push(newUser)
	localStorage.setItem('users', JSON.stringify(users))
}

export const loginUser = () => {
	return JSON.parse(localStorage.getItem("loginUser"))
}

export const logOut = () => {
	localStorage.removeItem("loginUser")
	localStorage.removeItem("token")
	window.location.href='/login'
}