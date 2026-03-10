import { createContext, useContext, useState } from 'react'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
	const [favorites, setFavorites] = useState([])

	const addFavorite = user => {
		setFavorites(prevFavorites => {
			const isAlreadyInFavorites = prevFavorites.some(item => item.id === user.id)

			if (isAlreadyInFavorites) {
				return prevFavorites
			}

			return [...prevFavorites, user]
		})
	}

	const removeFavorite = userId => {
		setFavorites(prevFavorites => prevFavorites.filter(item => item.id !== userId))
	}

	const isFavorite = userId => {
		return favorites.some(item => item.id === userId)
	}

	const value = {
		favorites,
		addFavorite,
		removeFavorite,
		isFavorite,
	}

	return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
	const context = useContext(FavoritesContext)

	if (!context) {
		throw new Error('useFavorites must be used within FavoritesProvider')
	}

	return context
}
