import { FaFacebook, FaXTwitter, FaYoutube } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-12 md:p-10">         
     <aside>
       <div className="flex justify-start items-center">
        <img src="https://i.postimg.cc/tCgCHKX3/logo.png" alt="" className="w-8 h-8 md:w-12 md:h-14"/>
       <h2 className="text-lg md:text-2xl font-bold text-orange-300">
              Stu<span className="text-orange-700">Nest</span>
       </h2>
       </div>
     </aside>
         
      <nav>
        <h6 className="footer-title md:text-lg text-orange-700 font-bold">Social</h6>
        <div className="flex justify-between items-center gap-3">
          <a>
            <FaXTwitter className="text-lg md:text-2xl text-[#1DA1F2]"/>
            </a>
          <a>
           <FaYoutube className="text-lg md:text-3xl text-[#FF0000]"/>
          </a>
          <a>
           <FaFacebook className="text-lg md:text-2xl text-[#1877F2]"/>
          </a>
        </div>
      </nav>  
      
    </footer>
  );
};

export default Footer;
