import { FaFacebook, FaFacebookF, FaTwitter, FaXTwitter, FaYoutube } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="px-10 lg:px-4  bg-gray-400/80">
      <div className="container flex flex-col justify-between py-4 mx-auto space-y-3 lg:flex-row lg:space-y-0">
        <div className="lg:w-1/3 lg:px-10">
          <a
            rel="noopener noreferrer"
            href="#"
            className="flex justify-center space-x-3 lg:justify-start"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-full dark:bg-violet-600">
              <img src="https://i.postimg.cc/Y06ShGrG/logo.png" alt="" className="w-8 h-8" />
              <h2 className="text-lg md:text-2xl font-bold text-orange-400 self-center">
                Stu<span className="text-orange-700">Nest</span>
              </h2>
            </div>
            
          </a>
        </div>
        <div className="grid grid-cols-2  text-sm gap-x-3 gap-y-8 lg:w-2/3 sm:grid-cols-4 mt-4">
        <div className="space-y-2">
            <h3 className="tracking-wide uppercase dark:text-gray-900 font-bold">
              Services
            </h3>
            <ul className="space-y-1">
              <li>
                <a rel="noopener noreferrer" href="#">
                 Help Center
                </a>
              </li>
              <li>
                <a rel="noopener noreferrer" href="#">
                  Routine
                </a>
              </li>
            </ul>
          </div>
         
          <div className="space-y-2">
            <h3 className="tracking-wide uppercase dark:text-gray-900 font-bold">
              Company
            </h3>
            <ul className="space-y-1">
              <li>
                <a rel="noopener noreferrer" href="#">
                  Privacy
                </a>
              </li>
              <li>
                <a rel="noopener noreferrer" href="#">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="uppercase dark:text-gray-900 font-bold">Students</h3>
            <ul className="space-y-1">
              <li>
                <a rel="noopener noreferrer" href="#">
                  Study Plan
                </a>
              </li>
              <li>
                <a rel="noopener noreferrer" href="#">
                  Guides
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <div className="uppercase dark:text-gray-900">Social media</div>
            <div className="flex justify-start space-x-3">
              <FaFacebookF className="w-4 h-4 text-[#3b5998]"/>
              <FaTwitter className="w-4 h-4 text-[#1DA1F2]"/>
              <FaYoutube className="w-4 h-4 text-[#FF0000]"/>
            </div>
          </div>
        </div>
      </div>
      <hr  className=" text-orange-400"/>
      <div className="py-4 text-sm text-center dark:text-gray-600">
        © 2022 StuNest. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
