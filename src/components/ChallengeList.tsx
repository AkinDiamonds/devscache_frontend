

const ChallengeList = () => (
    <>
        <section className="w-full space-y-2 py-[1rem]">
            <div className="flex items-center justify-between px-4">
                <div className="flex flex-col gap-1 mb-[1rem]">
                    <small className="text-blue-600 text-xs">Tactical Mode</small>
                    <h2 className="text-gray-600 font-semibold text-[1.5rem]">Challenges</h2>
                </div>

                <span className="text-gray-600 text-xs">42 Active</span>
            </div>

            <div className="flex flex-col gap-2  w-full px-[1rem]">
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

        </section>
    </>
)


export default ChallengeList