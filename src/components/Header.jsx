import { Link } from 'react-router-dom'
import { useFavorites } from '../contexts/FavoritesContext'

function Header() {
	const { favorites } = useFavorites()

	return (
		<header className='header'>
			<div className='header__brand'>User Catalog</div>
			<nav className='header__nav'>
				<Link className='header__link' to='/'>
					Каталог
				</Link>
				<Link className='header__link' to='/favorites'>
					Избранные ({favorites.length})
				</Link>
			</nav>
		</header>
	)
}

export default Header

