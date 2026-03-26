import { useMemo, useState } from 'react'
import UserCard from '../components/UserCard/UserCard'
import useDebounce from '../hooks/useDebounce'
import { useUsersContext } from '../context/UserContext'

function UsersPage() {
	const { users, loading, error } = useUsersContext()
	const [search, setSearch] = useState('')
	const debouncedSearch = useDebounce(search, 400)

	const filteredUsers = useMemo(() => {
		const normalizedQuery = debouncedSearch.trim().toLowerCase()
		if (!normalizedQuery) {
			return users
		}

		return users.filter(user => {
			const firstName = user.firstName.toLowerCase()
			const lastName = user.lastName.toLowerCase()
			return (
				firstName.includes(normalizedQuery) ||
				lastName.includes(normalizedQuery)
			)
		})
	}, [users, debouncedSearch])

	return (
		<section className='users-page'>
			<h1 className='users-page__title'>Каталог Юзеров</h1>

			<div className='users-page__controls'>
				<label className='users-page__control'>
					<input
						className='users-page__input'
						type='text'
						placeholder='Type first or last name'
						value={search}
						onChange={event => setSearch(event.target.value)}
					/>
				</label>
			</div>

			{loading && <p className='users-page__state'>Loading...</p>}
			{error && (
				<p className='users-page__state users-page__state_error'>{error}</p>
			)}
			{!loading && !error && filteredUsers.length === 0 && (
				<p className='users-page__state'>Пользователи не найдены</p>
			)}

			{!loading && !error && filteredUsers.length > 0 && (
				<div className='users-page__grid'>
					{filteredUsers.map(user => (
						<UserCard key={user.id} user={user} />
					))}
				</div>
			)}
		</section>
	)
}

export default UsersPage
