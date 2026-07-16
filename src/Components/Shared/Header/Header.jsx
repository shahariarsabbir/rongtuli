import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import '../Shared.css'
import {
	TiSocialTwitter,
	TiSocialYoutube,
	TiSocialFacebook,
	TiThMenu,
	TiTimes,
} from 'react-icons/ti'

const Header = () => {
	const socialIcon = (
		<>
			<TiSocialTwitter className="hover:text-[#f0f711]" />
			<TiSocialYoutube className="hover:text-[#f0f711]" />
			<TiSocialFacebook className="hover:text-[#f0f711]" />
		</>
	)
	const menuItems = (
		<>
			<NavLink to="/contact" className="hover:text-[#50506e]">
				Contact
			</NavLink>
			<NavLink to="/about" className="hover:text-[#50506e]">
				About
			</NavLink>
			<NavLink to="/news" className="hover:text-[#50506e]">
				News
			</NavLink>
		</>
	)
	const [open, setOpen] = useState(false)

	return (
		<header className="relative overflow-hidden bg-white">
			{/* Blue Header Area */}
			<div className="relative   bg-[#0099ff] px-5  ">
				<nav className="relative z-20 mx-auto flex max-w-7xl items-center justify-between py-5">
					{/* Logo */}
					<Link to="/" className="no-underline">
						<span className="rongtuli text-3xl font-black tracking-wider text-white md:text-4xl">
							রং <span className="text-[#f0f711]">তুলি</span>
						</span>
					</Link>

					{/* Desktop Menu */}
					<div className="absolute left-1/2 hidden -translate-x-1/2 gap-10 text-2xl text-white md:flex">
						{menuItems}
					</div>

					{/* Social */}
					<div className="hidden gap-3 text-4xl text-white md:flex">
						{socialIcon}
					</div>

					{/* Mobile Button */}
					<button
						onClick={() => setOpen(!open)}
						className="text-4xl text-white md:hidden"
					>
						{open ? <TiTimes /> : <TiThMenu />}
					</button>
				</nav>

				{/* Mobile Menu */}
				{open && (
					<div className="relative z-20 flex flex-col gap-5 text-center text-xl text-white md:hidden">
						{menuItems}
					</div>
				)}

				{/* Light Wave */}
				<svg
					className="absolute bottom-0 left-0 h-20 w-full"
					viewBox="0 0 1440 200"
					preserveAspectRatio="none"
				>
					<path
						fill="#7dd3fc"
						d="
						M0 120
						C300 200 500 20 800 100
						C1100 180 1250 50 1440 120
						V200
						H0Z"
					/>
				</svg>

				{/* Deep Wave */}
				<svg
					className="absolute bottom-0 left-0 h-14 w-full"
					viewBox="0 0 1440 200"
					preserveAspectRatio="none"
				>
					<path
						fill="#77c3f6"
						d="
						M0 140
						C300 220 500 40 800 120
						C1100 190 1250 70 1440 130
						V200
						H0Z"
					/>
				</svg>
			</div>
		</header>
	)
}

export default Header
