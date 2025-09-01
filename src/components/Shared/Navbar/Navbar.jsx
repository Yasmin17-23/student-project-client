import { Link, NavLink } from "react-router";
import useAuth from "../../../hooks/useAuth";
import profileImg from "../../../assets/profile-img.png";
import { RiMenu2Line } from "react-icons/ri";
import logo from "../../../assets/images/logo.png"

const Navbar = () => {
  const { user, logOut } = useAuth();

  const navItems = (
    <>
      <li className="mr-2">
        <NavLink
          to="/"
          className={({
            isActive,
          }) => `font-semibold text-md duration-300 hover:bg-orange-700 hover:shadow-md hover:shadow-amber-500
      ${
        isActive
          ? " hover:bg-orange-800 hover:text-white text-orange-300"
          : "text-white"
      }`}
        >
          Home
        </NavLink>
      </li>
      <li className="mr-2">
        <NavLink
          to="/about"
          className={({
            isActive,
          }) => `font-semibold text-md duration-300 hover:bg-orange-700 hover:shadow-md hover:shadow-amber-500
      ${
        isActive
          ? " hover:bg-orange-800 hover:text-white text-orange-800"
          : "text-white"
      }`}
        >
          About
        </NavLink>
      </li>
      <li className="mr-2">
        <NavLink
          to="/course"
          className={({
            isActive,
          }) => `font-semibold text-md duration-300 hover:bg-orange-700 hover:shadow-md hover:shadow-amber-500
      ${
        isActive
          ? " hover:bg-orange-800 hover:text-white text-orange-800"
          : "text-white"
      }`}
        >
          Course
        </NavLink>
      </li>
      { user && <li className="mr-2">
        <NavLink
          to="/dashboard"
          className={({
            isActive,
          }) => `font-semibold text-md duration-300 hover:bg-orange-700 hover:shadow-md hover:shadow-amber-500
      ${
        isActive
          ? " hover:bg-orange-800 hover:text-white text-orange-800"
          : "text-white"
      }`}
        >
          Dashboard
        </NavLink>
      </li> }
    </>
  );

  return (
    <div className="">
      <div className="navbar bg-base-200 shadow-sm px-4 md:px-6">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <RiMenu2Line className="text-orange-400 text-xl" />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-200 rounded-md  z-1 mt-5 ml-6 w-48 p-2 shadow"
            >
              {navItems}
            </ul>
          </div>
          <div className="flex items-center">  
            <img src={logo} alt="" className=" w-8 md:w-12 h-10 md:h-14"/>   
            <h2 className="md:text-2xl font-bold text-orange-300">
              Stu<span className="text-orange-700">Nest</span>
            </h2>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{navItems}</ul>
        </div>
        <div className="navbar-end">
          {!user ? (
            <div className="space-x-3">
              <Link
                to="/login"
                className="font-semibold text-sm md:text-md duration-300 px-1.5  md:px-3 py-0.5 md:py-1  
          bg-orange-500 text-white uppercase rounded-sm hover:bg-orange-700 shadow-md 
          shadow-yellow-600"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="font-semibold text-sm md:text-md duration-300 px-1.5 md:px-3 py-0.5 md:py-1  
          bg-orange-500 text-white uppercase rounded-sm hover:bg-orange-700 shadow-md 
          shadow-yellow-600"
              >
                Sign UP
              </Link>
            </div>
          ) : (
            <div className="flex justify-center items-center space-x-2">
              <div className="border-2 border-amber-800 rounded-full p-1">
                <img src={user && user?.photoURL ? user.photoURL : profileImg} alt="profile" 
                referrerPolicy="no-referrer"
                width="30"
                height="30"
                className=" rounded-full"/>
                
              </div>
              <div>
              <button onClick={logOut}
                className="font-semibold text-sm md:text-md duration-300 px-3 py-1  
          bg-orange-500 text-white uppercase rounded-sm hover:bg-orange-700 shadow-md 
          shadow-yellow-600 cursor-pointer"
              >
                Log Out
              </button>
            </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
