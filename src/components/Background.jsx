const AnimatedBackground = () => {
	return (
		<div className="pointer-events-none fixed inset-0 -z-10">
			<div className="absolute inset-0 bg-[#f3f2ef]" />
			<div className="absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(ellipse_at_top,rgba(10,102,194,0.10),transparent_65%)]" />
		</div>
	)
}

export default AnimatedBackground
