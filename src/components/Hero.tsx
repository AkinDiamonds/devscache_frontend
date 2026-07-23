const Hero = () => (
    <div className="w-full py-[2rem]">

        {/* Event pill */}
        <div className="flex items-center justify-center gap-2 border border-blue-400 bg-blue-100/50 p-4 h-[1.4rem] text-blue-600 rounded-full w-[80%] mx-auto ">
            <img src="src\assets\images\code-icon.png" alt="" />
            <p>Architecture Season 01</p>
        </div>

        {/* hero content */}
        <div className="px-[1.5rem] mt-[1.5rem] ">
            <h1 className="text-gray-600 text-center font-semibold text-[2rem] leading-tight">Train Like a <span className="text-blue-600">Pro Developer</span></h1>

            <p className="text-gray-600 text-center text-sm mt-4">
                Master web development through puzzles,
                simulations, architecture battles, and
                strategic challenges.
            </p>

            <div className="flex items-center flex-col gap-2 mt-[2rem] w-full">
                <button className="bg-blue-600 text-white w-full py-[0.75rem] rounded-md font-semibold">Start Training</button>
                <button className="bg-gray-700 text-white w-full py-[0.75rem] rounded-md font-semibold">Explore Challenges</button>


            </div>
        </div>



    </div>
)

export default Hero