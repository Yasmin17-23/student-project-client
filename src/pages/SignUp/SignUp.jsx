import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa6";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form"
import { useState } from "react";
import { uploadImage } from "../../api/utils";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";

const SignUp = () => {
  const { createUser, updateUserProfile, setLoading, signInWithGoogle } = useAuth()
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const { name, email, image, password } = data;
    

    try{
      setLoading(true)
       //upload image and get image url
       const image_url = await uploadImage(image)
       

       const result = await createUser(email, password);
       console.log(result)

       await updateUserProfile(name, image_url)
       toast.success('Sign Up Successfully!')
       navigate('/')

    } catch(err) {
      console.log(err)
      toast.error(err.message);
      setLoading(false)
    }  
  }

  //Handle google signin
  const handleGoogleSignIn = async () => {
    try{
        await signInWithGoogle()
        toast.success('Sign Up Successfully!')
        navigate('/')
    } catch(err){
      console.log(err)
      toast.error(err.message);
      setLoading(false)
    }
  }
  const passwordValidation = (value) => {
    if (value.length < 6) {
      return toast.error("Password must be at least 6 characters or longer");
    } else if (!/[A-Z]/.test(value)) {
      return toast.error("Password must contain at least one uppercase letter");
    } else if (!/[a-z]/.test(value)) {
      return toast.error("Password must contain at least one lowercase letter");
    }
    return true;
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col-reverse lg:flex-row-reverse">
        <div className="card bg-blue-950 w-full max-w-md shrink-0 shadow-2xl mx-8 md:min-h-[500px]">
          <div className="card-body text-center lg:text-left">
           <div className="flex flex-col justify-center items-center my-auto">
             <h1 className="md:text-3xl font-bold text-center">Welcome Back!</h1>
            <p className="py-6 ">
              Already signed up, Please enter your details and start your first
              study plan.
            </p>
           
              <div className="">
                <Link
                to="/login"
                className="font-semibold text-sm md:text-md duration-300 px-5  md:px-10 py-2 md:py-3  
                     bg-orange-500 text-white uppercase rounded-full hover:bg-orange-700 shadow-md 
                     shadow-yellow-600 "
              >
                Login
              </Link>
              </div>
           </div>
            
          </div>
        </div>
        <div className="mr-10">
          <div className="flex flex-col items-center">
            <div>
              <div className="flex justify-center items-center">
                <img
                  src="https://i.postimg.cc/Y06ShGrG/logo.png"
                  alt=""
                  className="w-12 h-12"
                />
                <h2 className="md:text-2xl font-semibold text-orange-300">
                  Stu<span className="text-orange-700">Nest</span>
                </h2>
              </div>
              <div className="flex flex-col justify-center items-center">
                <h1 className="md:text-3xl font-bold text-center">
                  Create an Account
                </h1>
                <button onClick={handleGoogleSignIn}
                  className="disabled:cursor-not-allowed  flex justify-center  items-center 
                     border m-3 p-2 border-orange-700 rounded-full cursor-pointer "
                >
                  <FaGoogle className="text-[#4285F4] " />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-center items-center space-y-4 flex-wrap">
              <p className="text-sm text-blue-800">Or Use Your Email For SignUp</p>
              <form onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-2 w-full md:w-3/4 mb-3">
                <label htmlFor="fullName" className="block mb-2 text-sm text-gray-400">Full Name</label>
                <input type="text" name="fullName"  placeholder="Full Name" className="bg-transparent border rounded-2xl 
                shadow-md text-sm px-6 py-1 outline-none text-gray-400 w-full mb-2"
                 {...register("fullName", { required: true })}/>
                  {errors.fullName && <span className='text-red-600 mt-2 text-sm'>
                    This name field is required</span>}
              </div>
              <div className="space-y-2 w-full md:w-3/4 mb-3">
                <label htmlFor="email" className="block mb-2 text-sm text-gray-400">Email</label>
                <input type="email" name="email" placeholder="Enter Email" className="bg-transparent border rounded-2xl 
                shadow-md text-sm px-6 py-1 outline-none text-gray-400 w-full mb-2"
                 {...register("email", { required: true })}/>
                  {errors.email && <span className='text-red-600 mt-2 text-sm'>
                    This name field is required</span>}
              </div>
             
             <div className="space-y-2 w-full md:w-3/4 mb-3">
                <label htmlFor="image" className="block mb-2 text-sm text-gray-400">PhotoURL</label>
                <input type="file" name="image"  placeholder="Enter Photo" className="bg-transparent border rounded-2xl 
                shadow-md text-sm px-6 py-1 outline-none text-gray-400 w-full mb-2"
                {...register("image")}/>
              </div>
             
             <div className="space-y-2 w-full md:w-3/4 mb-3 relative">
                <label htmlFor="password" className="block mb-2 text-sm text-gray-400">Enter Password</label>
                <input type={showPassword ? "text" : "password"} name="password" placeholder="******" className="bg-transparent border rounded-2xl 
                shadow-md text-sm px-6 py-1 outline-none text-gray-400 w-full mb-2"
                 {...register("password", { required: true, validate: passwordValidation })}/>
                  <span className="absolute top-9 right-4" onClick={() => setShowPassword(!showPassword)}>
                   {
                     showPassword ? <FaEyeSlash/> : <FaEye/>
                   }
                 </span>
                 {errors.password && <span className='text-red-600 mt-2 text-sm'>
                    This name field is required</span>}
              </div>
             
             
                <div>
                  <a className="link link-hover text-orange-800 text-sm">Forgot password?</a>
                </div>
                <div className="mt-5 flex-center">
                   <button
                type="submit"
                className="font-semibold text-sm md:text-md duration-300 px-5  md:px-10 py-2 md:py-3  
                     bg-orange-700 text-white uppercase rounded-full hover:bg-orange-900 shadow-md 
                     shadow-yellow-600 mb-4"
              >
                Sign Up
                </button>
                </div>
              
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
