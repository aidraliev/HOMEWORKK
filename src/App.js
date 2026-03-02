import React, { useEffect, useState } from 'react'
import './App.css'
import UsersPage from './pages/UsersPage'
import UserDetails from './pages/UserDetails'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import SearchPage from './search_objects'
import SearchDetails from './search_details'

function App() {
	return (
		<div className='app'>
			<Routes>
				<Route path='/' element={<Navigate to='/objects' replace />} />
				<Route path='/objects' element={<SearchPage />} />
				<Route path='/objects/:id' element={<SearchDetails />} />
			</Routes>
		</div>
	)
}

export default App
