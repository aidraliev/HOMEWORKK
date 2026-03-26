function UserCard({ user }) {
	return (
		<article className='user-card'>
			<img className='user-card__image' src={user.image} alt={`${user.firstName} ${user.lastName}`} />
			<div className='user-card__content'>
				<p className='user-card__field'>
					<span className='user-card__label'>First name:</span> {user.firstName}
				</p>
				<p className='user-card__field'>
					<span className='user-card__label'>Last name:</span> {user.lastName}
				</p>
				<p className='user-card__field'>
					<span className='user-card__label'>Age:</span> {user.age}
				</p>
				<p className='user-card__field'>
					<span className='user-card__label'>Email:</span> {user.email}
				</p>
				<p className='user-card__field'>
					<span className='user-card__label'>Phone:</span> {user.phone}
				</p>
			</div>
		</article>
	)
}

export default UserCard

