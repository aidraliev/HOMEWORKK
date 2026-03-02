import { Link } from 'react-router-dom'
import React, { useEffect, useState } from 'react'
import UserCard from '../components/UserCard.jsx'

function UsersPage() {
	const [users, setUsers] = useState([])
	const [loading, setLoading] = useState(true)
	const [value, setValue] = useState()
	useEffect(() => {
		fetch('https://jsonplaceholder.typicode.com/users')
			.then(response => response.json())
			.then(json => {
				setUsers(json)
				setLoading(false)
			})
	}, [])

	const handleSearch = e => {
		const input = e.target.value
		setValue(input)
		console.log(value)
	}

	if (loading) {
		return <p>Loading...</p>
	}

	return (
		<div>
			<h2>HomeWork</h2>
			<input onChange={handleSearch} value={value}></input>
			<div className='users-grid'>
				{users.map(user => (
					<UserCard key={user.id} userData={user} />
				))}
			</div>
		</div>
	)
}

export default UsersPage
