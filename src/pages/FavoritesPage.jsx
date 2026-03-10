import UserCard from '../components/UserCard'
import { useFavorites } from '../contexts/FavoritesContext'

function FavoritesPage() {
	const { favorites } = useFavorites()

	return (
		<section className='catalog'>
			<h1 className='catalog__title'>Избранные пользователи</h1>
			{favorites.length === 0 ? (
				<p className='catalog__empty'>Список избранных пуст</p>
			) : (
				<div className='catalog__grid'>
					{favorites.map(user => (
						<UserCard key={user.id} user={user} />
					))}
				</div>
			)}
		</section>
	)
}

export default FavoritesPage

