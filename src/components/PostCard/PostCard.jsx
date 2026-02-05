import React from 'react'
import './PostCard.css'

function PostCard({ post }) {
	return (
		<article className='post-card'>
			<h3 className='post-card__title'>{post.title}</h3>
			<p className='post-card__body'>{post.body}</p>
		</article>
	)
}

export default PostCard
