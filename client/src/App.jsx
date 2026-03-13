import "./App.css";
import "react-toastify/dist/ReactToastify.css";
import { Loader } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getUser, setOnlineUsers } from "./store/slices/authSlice.js";
import { connectSocket, disconnectSocket } from "./lib/socket";
import { io } from "socket.io-client";
import { BrowserRouter as Router, Route, Routes,Navigate, } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import Navbar from './components/Navbar.jsx'
import  Home from './pages/Home.jsx'
import  Register from './pages/Register.jsx'
import Login  from './pages/Login.jsx'
import Profile from './pages/Profile.jsx'
// import {setAuthUser} from './store/slices/authSlice.js'

const App = () => {
  const { authUser, isCheckingauth } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

//  const storedUser = localStorage.getItem("authUser")
//   ? JSON.parse(localStorage.getItem("authUser"))
//   : null;
//   if(storedUser){
//   dispatch(setAuthUser(storedUser)); // Redux me update
//   }


  useEffect(() => {
    dispatch(getUser());
    console.log("auth user data",authUser)
  }, []);

  useEffect(() => {
    if (authUser) {
       const socket = io("http://localhost:8086", {
       query: { user_id: authUser._id } // important!
       });

      socket.on("getOnlineUsers", (users) => {
        dispatch(setOnlineUsers(users));
      });
      return () => disconnectSocket();
    }
  }, [authUser]);

  if (isCheckingauth && !authUser) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="size-10 animate-spin" />
      </div>
    );
  }

  return (
    <>
      <Router> 
        <Navbar/>
        <Routes>
           <Route path="/" element={authUser ? <Home/>: <Navigate to={'/login'}/>} />
           <Route path="/register" element={!authUser ? <Register/>: <Navigate to={'/'}/>} />
           <Route path="/login" element={!authUser ? <Login/>: <Navigate to={'/'}/>} />
           <Route path="/profile" element={authUser ? <Profile/>: <Navigate to={'/login'}/>} />
        </Routes>
        <ToastContainer/>
        
      </Router>
    </>
  );
};

export default App;
