import React from 'react'
import './Header.css'

function Header() {
	return (
		<header className='header'>
			<div className='header__inner'>
				<div className='header__brand'>
					<h1 className='header__title'>Simple News</h1>
				</div>

				<nav className='header__nav'>
					<a className='header__link' href='#posts'>
						Posts
					</a>
				</nav>
			</div>
		</header>
	)
}

export default Header
