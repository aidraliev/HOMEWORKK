import React from 'react'
import './Footer.css'

function Footer() {
	return (
		<footer className='footer'>
			<p className='footer__text'> Bamboozled News</p>
			<p className='footer__text footer__text--muted'>
				Data source: JSONPlaceholder
			</p>
		</footer>
	)
}

export default Footer
