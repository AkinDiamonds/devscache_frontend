import {Link} from 'react-router-dom'

const FootNavs = () => (
    <div className="w-full bg-gray-800  float-bottom px-6 rounded-tr-lg text-white rounded-tl-lg h-[5rem] flex items-center justify-between ">
        <Link to={'/'} className='w-[14%] bg-blue-100/10 h-[2.8rem] rounded-lg flex flex-col items-center justify-center space-y-1 text-xs'>
            <img src="src\assets\images\home-active.svg" alt="" />
            <span className='text-blue-500'>Home</span>
        </Link>
        <Link to={'/challenges'} className='w-[14%] h-[2.8rem] rounded-lg flex flex-col items-center justify-center space-y-1 text-xs'>
            <img src="src\assets\images\challenges-icon.svg" alt="" />
            <span className='text-gray-400'>Challenges</span>
        </Link>
        <Link to={'/puzzles'} className='w-[14%] h-[2.8rem] rounded-lg flex flex-col items-center justify-center space-y-1 text-xs'>
            <img src="src\assets\images\puzzle-lined-icon.svg" alt="" />
            <span className='text-gray-400'>Puzzles</span>
        </Link>
        <Link to={'/ranks'} className='w-[14%] h-[2.8rem] rounded-lg flex flex-col items-center justify-center space-y-1 text-xs'>
            <img src="src\assets\images\chart-icon.svg" alt="" />
            <span className='text-gray-400'>Ranks</span>
        </Link>
        <Link to={'/profile'} className='w-[14%] h-[2.8rem] rounded-lg flex flex-col items-center justify-center space-y-1 text-xs'>
            <img src="src\assets\images\Profile-icon.svg" alt="" />
            <span className='text-gray-400'>Profile</span>
        </Link>
       
    </div>

)


export default FootNavs