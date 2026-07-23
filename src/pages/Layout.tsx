import {Outlet} from "react-router-dom"
import Header from "../components/Header"
import FootNavs from "../components/FootNavs"


const Layout = () => {
    return (
        <div className="main max-w-[375px]">
            <Header />
            <Outlet />
            <FootNavs />
        </div>
    );
}


export default Layout;