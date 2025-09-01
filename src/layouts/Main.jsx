import { Outlet } from "react-router"
import Navbar from "../components/Shared/Navbar/Navbar"
import Footer from "../components/Shared/Footer/Footer"


const Main = () => {
  return (
    <div className="font-open">
        <Navbar/>
        <div className="max-w-7xl  mx-auto my-5 pt-10 min-h-screen">
            <Outlet/>
        </div>
        <Footer/>
    </div>
  )
}

export default Main