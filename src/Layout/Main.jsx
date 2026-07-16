import React from 'react'
import Footer from '../Components/Shared/Footer/Footer'
import { Outlet } from 'react-router-dom'
import Header from '../Components/Shared/Header/Header'

const Main = () => {
	return (
		<div>
			<Header />
			<Outlet />
			<Footer />
		</div>
	)
}

export default Main
