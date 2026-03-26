import { createContext, useContext, useMemo } from 'react'
import useFetch from '../hooks/useFetch'

const USER_API_URL = 'https://dummyjson.com/users'
const UserContext = createContext(null)

export function UserProvider({ children }) {
	const { data, loading, error } = useFetch(USER_API_URL)

	const value = useMemo(
		() => ({
			users: Array.isArray(data?.users) ? data.users : [],
			loading,
			error,
		}),
		[data, loading, error],
	)

	return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export function useUsersContext() {
	const context = useContext(UserContext)

	if (!context) {
		throw new Error('useUsersContext must be used within UserProvider')
	}

	return context
}

