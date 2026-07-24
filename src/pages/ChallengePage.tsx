
const ChallengePage = () => (
    <div className="w-full h-[80vh] max-h-[645px]">

        <div className="flex items-center justify-center gap-2 w-[60%] mx-auto h-[2rem] border border-blue-200 bg-blue-100/20 rounded-full mt-[2rem] ">
            <img src="src\assets\images\code-icon.png" alt="" />
            <p className="text-sm text-blue-600">Frontend Development</p>
        </div>

        <h1 className="text-center text-gray-700 text-[2rem] font-semibold mt-8 ">Select a <span className="text-blue-600">Challenge</span></h1>

        <div className="w-full px-[1rem] mt-[1.5rem] flex flex-col gap-4">
                <div className="flex w-full gap-2 bg-blue-200/20 p-4 rounded-lg items-center">
                    <div className="bg-blue-100/50 min-w-[2.5rem] min-h-[2.5rem] rounded-lg flex items-center justify-center">
                        <img src="src\assets\images\puzzle-icon.svg" alt="" />
                    </div>

                    <div className="flex flex-col gap-2 w-full ">
                        <h3 className="text-blue-600 font-semibold text-[1rem]">CSS Layout Solver</h3>
                        <p className="text-gray-600 text-sm">Elo: 1400 • Sove for layout and spacing consistency</p>
                    </div>
                </div>

                <div className="flex w-full gap-2 bg-blue-200/20 p-4 rounded-lg items-center">
                    <div className="bg-blue-100/50 min-w-[2.5rem] min-h-[2.5rem] rounded-lg flex items-center justify-center">
                        <img src="src\assets\images\puzzle-icon.svg" alt="" />
                    </div>

                    <div className="flex flex-col gap-2 w-full ">
                        <h3 className="text-blue-600 font-semibold text-[1rem]">CSS Layout Solver</h3>
                        <p className="text-gray-600 text-sm">Elo: 1400 • Sove for layout and spacing consistency</p>
                    </div>
                </div>

                <div className="flex w-full gap-2 bg-blue-200/20 p-4 rounded-lg items-center">
                    <div className="bg-blue-100/50 min-w-[2.5rem] min-h-[2.5rem] rounded-lg flex items-center justify-center">
                        <img src="src\assets\images\puzzle-icon.svg" alt="" />
                    </div>

                    <div className="flex flex-col gap-2 w-full ">
                        <h3 className="text-blue-600 font-semibold text-[1rem]">CSS Layout Solver</h3>
                        <p className="text-gray-600 text-sm">Elo: 1400 • Sove for layout and spacing consistency</p>
                    </div>
                </div>

        </div>
    </div>
)


export default ChallengePage