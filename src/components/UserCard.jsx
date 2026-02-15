import { Link } from 'react-router-dom'

function UserCard({ userData }) {
	if (!userData) return null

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
			<Link className='user-card__link' to={`/users/${userData.id}`}>
				Подробнее
			</Link>
		</div>
	)
}

export default UserCard
