import '../Shared.css'

const Footer = () => {
	return (
		<footer className="relative bg-[#0099ff] text-white">
			{/* Light Wave (Back Layer) */}
			<svg
				className="absolute -top-20 left-0 h-32 w-full"
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 1440 200"
				preserveAspectRatio="none"
			>
				<path
					fill="#0099ff"
					d="
					M0,100
					C240,200 480,20 720,100
					C960,180 1200,40 1440,100
					L1440,200
					L0,200Z"
				/>
			</svg>

			{/* Deep Wave (Front Layer) */}
			<svg
				className="absolute -top-16 left-0 h-28 w-full"
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 1440 200"
				preserveAspectRatio="none"
			>
				<path
					fill="#7dd3fc"
					d="
					M0,80
					C240,180 480,0 720,80
					C960,160 1200,20 1440,80
					L1440,200
					L0,200Z"
				/>
			</svg>

			{/* Footer Content */}
			<div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6">
				<h2
					className="
					grad
					mb-5
					text-3xl
					font-extrabold
					leading-tight
					tracking-wide
					sm:text-5xl
					md:text-7xl
					"
				>
					<span className="text-[#f0f711]">রং</span> তুলি একাডেমিক কেয়ার
				</h2>

				<p className="mx-auto max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
					শিক্ষার আলোয় গড়ি আগামী দিনের বাংলাদেশ। রংতুলি একাডেমিক কেয়ার
					শিক্ষার্থীদের জন্য মানসম্মত শিক্ষা ও দক্ষতা উন্নয়নের একটি বিশ্বস্ত
					প্ল্যাটফর্ম।
				</p>
			</div>
		</footer>
	)
}

export default Footer
