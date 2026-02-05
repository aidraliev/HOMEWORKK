import React, { useEffect, useState } from 'react'
import PostCard from '../PostCard/PostCard'
import './Posts.css'

function Posts() {
	const [posts, setPosts] = useState([])
	const [status, setStatus] = useState('loading') // loading | success | error
	const [error, setError] = useState('')

	useEffect(() => {
		async function loadPosts() {
			try {
				const res = await fetch('https://jsonplaceholder.typicode.com/posts')
				if (!res.ok) throw new Error(`HTTP error: ${res.status}`)
				const data = await res.json()
				setPosts(data)
				setStatus('success')
			} catch (e) {
				setError(e instanceof Error ? e.message : 'Unknown error')
				setStatus('error')
			}
		}

		loadPosts()
	}, [])

	return (
		<main className='main' id='posts'>
			<div className='main__inner'>
				<h2 className='main__title'>Latest posts</h2>

				{status === 'loading' && <p className='main__info'>Loading…</p>}

				{status === 'error' && (
					<div className='main__error'>
						<p className='main__error-title'>Failed to load posts</p>
						<p className='main__error-text'>{error}</p>
					</div>
				)}

				{status === 'success' && (
					<section className='posts'>
						{posts.map(post => (
							<PostCard key={post.id} post={post} />
						))}
					</section>
				)}
			</div>
		</main>
	)
}

export default Posts
