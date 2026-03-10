import { createContext, useContext, useEffect, useState } from 'react'

const UsersContext = createContext(null)

function getUsersUrl(search) {
	const trimmedSearch = search.trim()
	if (!trimmedSearch) {
		return 'https://dummyjson.com/users'
	}

	return `https://dummyjson.com/users/search?q=${encodeURIComponent(trimmedSearch)}`
}

export function UsersProvider({ children }) {
	const [users, setUsers] = useState([])
	const [search, setSearch] = useState('')
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')

	useEffect(() => {
		const controller = new AbortController()

		async function loadUsers() {
			setLoading(true)
			setError('')

			try {
				const response = await fetch(getUsersUrl(search), {
					signal: controller.signal,
				})

				if (!response.ok) {
					throw new Error('Failed to load users')
				}

				const data = await response.json()
				setUsers(Array.isArray(data.users) ? data.users : [])
			} catch (fetchError) {
				if (fetchError.name !== 'AbortError') {
					setUsers([])
					setError('Не удалось загрузить пользователей')
				}
			} finally {
				setLoading(false)
			}
		}

		loadUsers()

		return () => {
			controller.abort()
		}
	}, [search])

	return (
		<UsersContext.Provider
			value={{
				users,
				search,
				setSearch,
				loading,
				error,
			}}
		>
			{children}
		</UsersContext.Provider>
	)
}

export function useUsers() {
	const context = useContext(UsersContext)

	if (!context) {
		throw new Error('useUsers must be used within UsersProvider')
	}

	return context
}

