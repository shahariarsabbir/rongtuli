import React from 'react'
import { Link } from 'react-router-dom'

const Rongtuli = () => {
	return (
		<section className="relative overflow-hidden   mb-20 mt-5">
			<div className="mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
				<h1
					className="max-w-4xl text-4xl font-black leading-tight text-[#575773]
				md:text-7xl"
				>
					স্বাগতম রং তুলি একাডেমিক কেয়ারে
				</h1>

				<p className="mb-4 text-xl font-semibold text-[#0099ff] md:text-2xl mt-10 tracking-widest">
					শিক্ষার আলোয়
					<span className="text-[#0099ff]"> গড়ি আগামী দিনের বাংলাদেশ</span>
				</p>

				<p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-600 md:text-xl font-bold">
					রংতুলি একাডেমিক কেয়ার একটি আধুনিক শিক্ষা প্ল্যাটফর্ম, যেখানে
					শিক্ষার্থীরা পাবে মানসম্মত শিক্ষা, দক্ষতা উন্নয়ন এবং সফল ভবিষ্যৎ
					গড়ার সঠিক দিকনির্দেশনা।
				</p>

				<div className="mt-8 flex flex-col gap-4 sm:flex-row">
					<Link
						to="/about"
						className="
                        btn
						rounded-full
						border-2
						border-[#0099ff]
                        btn-xl
						text-xl
						font-bold
						text-[#0099ff]
						transition
						hover:bg-[#0099ff]
						hover:text-white
						"
					>
						আমাদের সম্পর্কে
					</Link>
				</div>
			</div>
		</section>
	)
}

export default Rongtuli
