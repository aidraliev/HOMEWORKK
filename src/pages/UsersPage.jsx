import { Link } from 'react-router-dom'
import React, { useEffect, useState } from 'react'
import UserCard from '../components/UserCard.jsx'

function UsersPage() {
	const [users, setUsers] = useState([])

	useEffect(() => {
		fetch('https://jsonplaceholder.typicode.com/users')
			.then(response => response.json())
			.then(json => setUsers(json))
	}, [])

	return (
		<div>
			<h2>HomeWork</h2>

			<div className='users-grid'>
				{users.map(user => (
					<UserCard key={user.id} userData={user} />
				))}
			</div>
		</div>
	)
}

export default UsersPage
