import './App.css'
import UsersPage from './pages/UsersPage'
import FavoritesPage from './pages/FavoritesPage'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'

function App() {
	return (
		<div className='app'>
			<Header />
			<Routes>
				<Route path='/' element={<UsersPage />} />
				<Route path='/favorites' element={<FavoritesPage />} />
			</Routes>
		</div>
	)
}

export default App
