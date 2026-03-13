import {
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Loader,
  MessageSquare,
  User,
  UserPen
} from "lucide-react";
import {Link} from 'react-router-dom'
import AuthImagePattern from '../components/AuthImagePattern'
import { useState } from "react";
import {register} from '../store/slices/authSlice.js'
import {useDispatch,useSelector} from 'react-redux'

const Register = () => {
  const [showpassword,setshowpassword] =useState(false);
  const [formData,setFormData] = useState({Fullname:"",Email:"",Password:"" })

  const dispatch =useDispatch();
  const {isSigningUp} = useSelector((state)=>state.auth);

  const handleSubmit =(e)=>{

    e.preventDefault();
    dispatch(register(formData));
  }
  return (
  <>
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
      <div className="flex flex-col justify-center items-center px-6 py-12">
        <div className="w-full h-[90%] max-w-md">
          {/* Logo & heading */}
          <div className="flex flex-col items-center text-center mb-5">
            <div className="bg-blue-100 p-3 rounded-lg">
              <MessageSquare className="text-blue-600 w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold mt-4">Create Account</h1>
            <p className="text-gray-500 text-sm mt-2">
              Get started with free account
            </p>
          </div>

          {/* register form */}
        <form onSubmit={handleSubmit} className="space-y-3">
           {/* Email input */}
            <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Fullname</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <  UserPen className="w-5 h-5" />
              </span>
              <input
                type="text"
                className="w-full border-gray-300 rounded-md py-2 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Name"
                value={formData.Fullname}
                required
                onChange={(e) => setFormData({ ...formData, Fullname: e.target.value })}
               
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Mail className="w-5 h-5" />
              </span>
              <input
                type="text"
                className="w-full border-gray-300 rounded-md py-2 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="you@gmail.com"
                value={formData.Email}
                required
                onChange={(e) => setFormData({ ...formData, Email: e.target.value })}
               
              />
            </div>
          </div>

          {/* Password input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Lock className="w-5 h-5" />
              </span>
              <input
                type={showpassword ? 'text' : 'password'}
                className="w-full border-gray-300 rounded-md py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="********"
                value={formData.Password}
                required
                onChange={(e) => setFormData({ ...formData, Password: e.target.value })}
              />
              <button
                type="button"
                className="absolute  right-3 top-1/2 -translate-y-1/2 text-gray-400"
                onClick={() => setshowpassword(!showpassword)}
              >
                {showpassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isSigningUp}
            className="bg-blue-600 hover:bg-blue-700 mt-7 text-white font-medium py-2 w-full rounded-md transition duration-200 flex justify-center items-center gap-2"
          >
            {isSigningUp ? <><Loader className="h-5 w-5 animate-spin"/>Loading...</> : "Create Account"}
          </button>
        </form>   
        {/* footer */}
         <div className="mt-6 text-center">
                  <p className="text-sm text-gray-500">
                    Already have an account?{" "}
                    <Link to={'/login'} className="text-blue-600 hover:underline">login Account</Link>
                  </p>
         </div>

        </div> 
      </div>
       <AuthImagePattern title={'Join our Community'} subtitle={'connect with your friends and family,share your thoughts and stay in touch with loved one'}/>
      
    </div>
  </>
);
}
export default Register;
