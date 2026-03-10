import { useFavorites } from '../contexts/FavoritesContext'

function UserCard({ user }) {
	const { addFavorite, removeFavorite, isFavorite } = useFavorites()

	if (!user) return null

	const favorite = isFavorite(user.id)

	const handleFavoriteClick = () => {
		if (favorite) {
			removeFavorite(user.id)
			return
		}

		addFavorite(user)
	}

	return (
		<article className='user-card'>
			<img className='user-card__image' src={user.image} alt={`${user.firstName} ${user.lastName}`} />
			<div className='user-card__content'>
				<h3 className='user-card__name'>
					{user.firstName} {user.lastName}
				</h3>
				<p className='user-card__field'>
					<span className='user-card__field-title'>Имя:</span> {user.firstName}
				</p>
				<p className='user-card__field'>
					<span className='user-card__field-title'>Фамилия:</span> {user.lastName}
				</p>
				<p className='user-card__field'>
					<span className='user-card__field-title'>Возраст:</span> {user.age}
				</p>
				<p className='user-card__field'>
					<span className='user-card__field-title'>Email:</span> {user.email}
				</p>
				<p className='user-card__field'>
					<span className='user-card__field-title'>Телефон:</span> {user.phone}
				</p>
				<p className='user-card__field'>
					<span className='user-card__field-title'>Город:</span> {user.address?.city}
				</p>
				<button
					className={`user-card__button ${favorite ? 'user-card__button_active' : ''}`}
					type='button'
					onClick={handleFavoriteClick}
				>
					{favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
				</button>
			</div>
		</article>
	)
}

export default UserCard
