import { useMemo, useState } from 'react'
import UserCard from '../components/UserCard'
import { useUsers } from '../contexts/UsersContext'

function UsersPage() {
	const { users, search, setSearch, loading, error } = useUsers()
	const [maxAge, setMaxAge] = useState('')

	const filteredUsers = useMemo(() => {
		if (maxAge.trim() === '') {
			return users
		}

		const parsedAge = Number(maxAge)
		if (Number.isNaN(parsedAge) || parsedAge < 0) {
			return users
		}

		return users.filter(user => user.age <= parsedAge)
	}, [users, maxAge])

	return (
		<section className='catalog'>
			<h1 className='catalog__title'>Каталог пользователей</h1>
			<div className='catalog__controls'>
				<label className='catalog__control'>
					<span className='catalog__label'>Поиск</span>
					<input
						className='catalog__input'
						type='text'
						placeholder='Введите имя, например John'
						value={search}
						onChange={event => setSearch(event.target.value)}
					/>
				</label>
				<label className='catalog__control'>
					<span className='catalog__label'>Максимальный возраст</span>
					<input
						className='catalog__input'
						type='number'
						min='0'
						placeholder='Например 30'
						value={maxAge}
						onChange={event => setMaxAge(event.target.value)}
					/>
				</label>
			</div>

			{loading && <p className='catalog__status'>Загрузка...</p>}
			{error && <p className='catalog__status catalog__status_error'>{error}</p>}

			{!loading && !error && filteredUsers.length === 0 && (
				<p className='catalog__empty'>Пользователи не найдены</p>
			)}

			{!loading && !error && filteredUsers.length > 0 && (
				<div className='catalog__grid'>
					{filteredUsers.map(user => (
						<UserCard key={user.id} user={user} />
					))}
				</div>
			)}
		</section>
	)
}

export default UsersPage
