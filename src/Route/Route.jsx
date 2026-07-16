import React from 'react'
import Rongtuli from '../Components/Rongtuli/Rongtuli'
import { createBrowserRouter } from 'react-router-dom'
import Main from '../Layout/Main'
import Home from '../Components/Home/Home'
import About from '../Components/About/About'
import Contact from '../Components/Contact/Contact'
import News from '../Components/News/News'

export const router = createBrowserRouter([
	{
		path: '/',
		element: <Main />,
		children: [
			{ path: '/', element: <Home /> },
			{ path: 'rongtuli', element: <Rongtuli /> },
			{ path: 'about', element: <About /> },
			{ path: 'contact', element: <Contact /> },
			{ path: 'news', element: <News /> },
		],
	},
])
const Route = () => {
	return <div></div>
}

export default router
