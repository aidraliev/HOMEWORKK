import { useEffect, useState } from 'react'

function SearchPage() {
	const [objects, setObjects] = useState([])
	const [query, setQuery] = useState('')
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		fetch(`https://dummyjson.com/products/search?q=${query}`)
			.then(Response => Response.json())
			.then(objects => {
				setObjects(objects.products)
			})
	}, [query])

	const handleChange = e => {
		const input = e.target.value
		setQuery(input)
		console.log(query)
	}
	return (
		<div>
			<input onChange={handleChange}></input>
			{objects?.map(object => (
				<div>
					<p>{object.id}</p>
					<p>{object.title}</p>
				</div>
			))}
		</div>
	)
}

export default SearchPage
