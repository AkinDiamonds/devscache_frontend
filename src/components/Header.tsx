
const Header = () => (
        <>
                <div className="flex justify-between items-center w-full h-[4rem] px-4">
                <div className="left flex items-center justify-start gap-[0.5rem]">
                    <div className='w-[2rem] border border h-[2rem] border-gray-200 rounded-full flex items-center justify-center overflow-hidden'>
                        <img src="src\assets\images\profile-avatar.png" alt="" />
                    </div>
                    <h2 className='text-blue-600 font-bold '>DevTactics</h2>
                </div>
                <div className="flex items-center gap-2 text-blue-600">
                    <img src="src\assets\images\badge.png" alt="badge icon" />
                    <p>1250 Elo</p>
                </div>
                </div>
            
        </>
)

export default Header;