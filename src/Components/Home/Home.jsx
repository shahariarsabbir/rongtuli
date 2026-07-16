import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
	return (
		<div className="hero   min-h-screen">
			<div className="hero-content text-center">
				<div className="max-w-md">
					<h1 className="text-6xl font-bold">
						অন্বেষণ করুন <span className="grad">রংতুলি</span> একাডেমিক কেয়ার
					</h1>
					<p className="py-6 text-2xl font-bold">
						বাংলাদেশের শিক্ষার্থীদের জন্য একটি আধুনিক শিক্ষা প্ল্যাটফর্ম। এখানে
						আমরা মানসম্মত শিক্ষা, দক্ষতা উন্নয়ন এবং শিক্ষার্থীদের ভবিষ্যৎ গড়ার
						লক্ষ্যে কাজ করি।
					</p>
					<Link to="/rongtuli" className="btn btn-xl bg-[#0099ff] text-white">
						Get Started
					</Link>
				</div>
			</div>
		</div>
	)
}

export default Home
