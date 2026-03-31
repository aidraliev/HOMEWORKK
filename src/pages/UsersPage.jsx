import { useEffect, useMemo, useState } from 'react'
import UserCard from '../components/UserCard/UserCard'

const INITIAL_FORM = {
	firstName: '',
	lastName: '',
	age: '',
	email: '',
}

function UsersPage() {
	const [users, setUsers] = useState([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')
	const [search, setSearch] = useState('')
	const [form, setForm] = useState(INITIAL_FORM)
	const [formErrors, setFormErrors] = useState({})

	useEffect(() => {
		let isMounted = true

		async function fetchUsers() {
			setLoading(true)
			setError('')

			try {
				const response = await fetch('https://dummyjson.com/users')
				if (!response.ok) {
					throw new Error('Failed to load users')
				}

				const data = await response.json()
				if (isMounted) {
					setUsers(Array.isArray(data.users) ? data.users : [])
				}
			} catch (fetchError) {
				if (isMounted) {
					setError('Не удалось загрузить пользователей')
				}
			} finally {
				if (isMounted) {
					setLoading(false)
				}
			}
		}

		fetchUsers()

		return () => {
			isMounted = false
		}
	}, [])

	const filteredUsers = useMemo(() => {
		const query = search.trim().toLowerCase()
		if (!query) {
			return users
		}

		return users.filter(user => {
			const firstName = String(user.firstName || '').toLowerCase()
			const lastName = String(user.lastName || '').toLowerCase()
			const email = String(user.email || '').toLowerCase()
			return (
				firstName.includes(query) ||
				lastName.includes(query) ||
				email.includes(query)
			)
		})
	}, [users, search])

	const handleChange = event => {
		const { name, value } = event.target
		setForm(prev => ({ ...prev, [name]: value }))
		setFormErrors(prev => ({ ...prev, [name]: '' }))
	}

	const validateForm = values => {
		const errors = {}

		if (!values.firstName.trim()) {
			errors.firstName = 'Введите имя'
		}
		if (!values.lastName.trim()) {
			errors.lastName = 'Введите фамилию'
		}
		if (!values.email.includes('@')) {
			errors.email = 'Email должен содержать @'
		}

		const ageValue = Number(values.age)
		if (!values.age || Number.isNaN(ageValue) || ageValue <= 0) {
			errors.age = 'Возраст должен быть больше 0'
		}

		return errors
	}

	const handleSubmit = event => {
		event.preventDefault()

		const validationErrors = validateForm(form)
		setFormErrors(validationErrors)

		if (Object.keys(validationErrors).length > 0) {
			return
		}

		const newUser = {
			id: Date.now(),
			firstName: form.firstName.trim(),
			lastName: form.lastName.trim(),
			age: Number(form.age),
			email: form.email.trim(),
		}

		setUsers(prev => [newUser, ...prev])
		setForm(INITIAL_FORM)
		setFormErrors({})
	}

	return (
		<section className='users-page'>
			<form className='users-page__form' onSubmit={handleSubmit}>
				<div className='users-page__form-grid'>
					<label className='users-page__field'>
						<span className='users-page__label'>First name</span>
						<input
							className={`users-page__input ${formErrors.firstName ? 'users-page__input_error' : ''}`}
							type='text'
							name='firstName'
							value={form.firstName}
							onChange={handleChange}
						/>
						{formErrors.firstName && (
							<span className='users-page__error'>{formErrors.firstName}</span>
						)}
					</label>

					<label className='users-page__field'>
						<span className='users-page__label'>Last name</span>
						<input
							className={`users-page__input ${formErrors.lastName ? 'users-page__input_error' : ''}`}
							type='text'
							name='lastName'
							value={form.lastName}
							onChange={handleChange}
						/>
						{formErrors.lastName && (
							<span className='users-page__error'>{formErrors.lastName}</span>
						)}
					</label>

					<label className='users-page__field'>
						<span className='users-page__label'>Age</span>
						<input
							className={`users-page__input ${formErrors.age ? 'users-page__input_error' : ''}`}
							type='number'
							name='age'
							value={form.age}
							onChange={handleChange}
						/>
						{formErrors.age && (
							<span className='users-page__error'>{formErrors.age}</span>
						)}
					</label>

					<label className='users-page__field'>
						<span className='users-page__label'>Email</span>
						<input
							className={`users-page__input ${formErrors.email ? 'users-page__input_error' : ''}`}
							type='email'
							name='email'
							value={form.email}
							onChange={handleChange}
						/>
						{formErrors.email && (
							<span className='users-page__error'>{formErrors.email}</span>
						)}
					</label>
				</div>

				<button className='users-page__button' type='submit'>
					Добавить пользователя
				</button>
			</form>

			<div className='users-page__search'>
				<label className='users-page__field'>
					<input
						className='users-page__input'
						type='text'
						placeholder='Введите имя, фамилию или email'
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
