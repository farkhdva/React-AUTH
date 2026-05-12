import React from 'react'
import { useState } from 'react'
import { loginUser, logOut } from '../../auth/auth'

function Home() {
  return (
    <div>
      <h1>Home</h1>
      <p>Welcome to the home page!</p>
      <p>Logged in as: {loginUser().username}</p>
      <button onClick={logOut}>Logout</button>
    </div>

  )
}

export default Home