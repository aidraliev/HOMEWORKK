import React, { useEffect, useState } from 'react'
import './App.css'
import UsersPage from './pages/UsersPage'
import UserDetails from './pages/UserDetails'
import { Routes, Route, Link, Navigate } from 'react-router-dom'

function App() {
	return (
		<div className='app'>
			<Routes>
				<Route path='/' element={<Navigate to='/users' replace />} />
				<Route path='/users' element={<UsersPage />} />
				<Route path='/users/:id' element={<UserDetails />} />
			</Routes>
		</div>
	)
}

export default App
