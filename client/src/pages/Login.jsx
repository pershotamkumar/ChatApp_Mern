import { Eye, EyeOff, Loader, Loader2, Lock, Mail, MessageSquare } from "lucide-react";
import { useState } from "react";
import {useDispatch,useSelector} from 'react-redux'
import { logout } from "../store/slices/authSlice";
import {Link} from 'react-router-dom'
import AuthImagePattern from '../components/AuthImagePattern'
import {login} from '../store/slices/authSlice.js'
const Login = () => {
  const [showPassword, SetshowPassword] = useState(false);
  const [formData ,SetformData]  = useState({
    email:'',
    password:''
  })
  const {isloggingIn} = useSelector((state)=>state.auth);
  const dispatch = useDispatch();

  const handleSubmit =(e)=>{
    e.preventDefault();
    dispatch(login(formData));
    console.log("button clicked")
  }
 return (
  <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
    {/* Left side form */}
    <div className="flex flex-col justify-center items-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Logo & heading */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="bg-blue-100 p-3 rounded-lg">
            <MessageSquare className="text-blue-600 w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold mt-4">Welcome Back</h1>
          <p className="text-gray-500 text-sm mt-2">Sign in to your account</p>
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email input */}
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
                value={formData.email}
                required
                onChange={(e) => SetformData({ ...formData, email: e.target.value })}
               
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
                type={showPassword ? 'text' : 'password'}
                className="w-full border-gray-300 rounded-md py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="********"
                value={formData.password}
                required
                onChange={(e) => SetformData({ ...formData, password: e.target.value })}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                onClick={() => SetshowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isloggingIn}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 w-full rounded-md transition duration-200 flex justify-center items-center gap-2"
          >
            {isloggingIn ? <><Loader className="h-5 w-5 animate-spin"/>Loading...</> : "Sign In"}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Don't have an account?{" "}
            <Link to={'/register'} className="text-blue-600 hover:underline">Create Account</Link>
          </p>
        </div>
      </div>
    </div>

    {/* Right Side */}
    
    <AuthImagePattern title={'Well Come Back'} subtitle={'sign in to continue your conversation and catch up with your messages'}/>

  </div>
);

};

export default Login;
