import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

function UserDetails() {
	const { id } = useParams()
	const [userData, setUser] = useState(null)

	useEffect(() => {
		fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
			.then(res => res.json())
			.then(user => setUser(user))
	}, [id])

	if (!userData) return <p>Loading user #{id}...</p>

	return (
		<div className='user-card'>
			<div className='user-card__top'>
				<h3 className='user-card__name'>{userData.name}</h3>
				<span className='user-card__id'>ID: {userData.id}</span>
			</div>

			<p className='user-card__field'>
				<b>Username:</b> {userData.username}
			</p>
			<p className='user-card__field'>
				<b>Email:</b> {userData.email}
			</p>
			<p className='user-card__field'>
				<b>Phone:</b> {userData.phone}
			</p>
			<p className='user-card__field'>
				<b>Website:</b> {userData.website}
			</p>
			<p className='user-card__field'>
				<b>Company:</b> {userData.company?.name}
			</p>
			<p className='user-card__field'>
				<b>City:</b> {userData.address?.city}
			</p>
		</div>
	)
}

export default UserDetails
