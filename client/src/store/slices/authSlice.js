import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {axiosInstance} from '../../lib/axios.js'
import { connectSocket, disconnectSocket} from '../../lib/socket.js'
import { toast } from 'react-toastify';
export const getUser =createAsyncThunk("user/me",async(_ ,thunkAPI)=>{
    try {
        const res = await axiosInstance.get('/user/me');
        connectSocket(res.data.user);
        console.log("get me function",res.data.user);
        return res.data.user;
    } catch (error) {
        console.log("Error Fetching User:",error);
        return thunkAPI.rejectWithValue(error.res?.data||'failed to fetch user')
        
    }
})


export const logout =createAsyncThunk('user/sign-out',async(_,thunkAPI)=>{

    try {
        await axiosInstance.get('/user/Sign-Out');
        disconnectSocket();
        toast.success("logged out !")
        return null;
    } catch (error) {
        toast.error(error.response?.data.error || 'error occur while logout try again!')
        return thunkAPI.rejectWithValue(error.response?.data.message||'failed to fetch user')
    }
})

export const login = createAsyncThunk('user/login',async(data,thunkAPI)=>{
try {
    const res = await axiosInstance.post('/user/login',data);
    connectSocket(res.data)
    //data saved into local storage;
    // localStorage.setItem("token", res.data.token); 
    // localStorage.setItem("authUser", JSON.stringify(res.data.user));
    
    toast.success("Loggined in successfully!");
    return res.data.user; 
} catch (error) {
    toast.error(error.response?.data.message);
    return thunkAPI.rejectWithValue(error.response?.data.message);
    
}

})
export const register = createAsyncThunk('/user/Sign-Up',async(data,thunkAPI)=>{
    try {
      const res = await axiosInstance.post('/user/Sign-Up',data);
      connectSocket(res.data);
      toast.success("user Regiter Sucessfully!")
      return res.data.user;
    } catch (error) {
      toast.error(error.response?.data.message);
      return thunkAPI.rejectWithValue(error.response?.data.message)  
    }
})

export const updateProfile = createAsyncThunk("/user/updateProfile",async(data,thunkAPI)=>{
    
    try {
        const res = await axiosInstance.put("/user/update-profile",data);
        console.log(res);
        toast.success("Image Updated Successfully!!");
        return res.data;

    } catch (error) {
         console.log("error?.response?.data?.message",error);
         toast.error(error?.response?.data?.message);
         thunkAPI.rejectWithValue(error?.response?.message?.data);
    }
    
}) 

const authSlice = createSlice({
    name:"auth",
    initialState:{
        authUser:null,
        isSigningUp:false,
        isloggingIn:false,
        isUpdatingProfile:false,
        isCheckingauth:true,
        onlineUsers:[], 
    },
    reducers:{
        setOnlineUsers(state,action){
            state.onlineUsers = action.payload;
        },
    //    setAuthUser(state,action){
    //    state.authUser = action.payload; 
    //    }
    },
    extraReducers: (builder)=>{
        builder.addCase(getUser.fulfilled,(state,action)=>{
            state.authUser = action.payload;
            state.isCheckingauth = false;
            console.log("action payload fullfilled",action.payload)
        })
        .addCase(getUser.rejected,(state,action)=>{
            state.authUser = null;
            state.isCheckingauth = false;
        }).addCase(logout.fulfilled,(state)=>{
            state.authUser = null;
        }).addCase(logout.rejected,(state)=>{
            state.authUser = state.authUser;
        }).addCase(login.pending,(state)=>{
            state.isloggingIn =true;
        }).addCase(login.fulfilled,(state,action)=>{
            console.log('payload console:',action.payload)
            state.authUser = action.payload;
            state.isloggingIn = false;
    }).addCase(login.rejected,(state)=>{
        state.isloggingIn =false
    }).addCase(register.pending,(state)=>{
        state.isSigningUp = true;
    }).addCase(register.fulfilled,(state,action)=>{
        state.authUser = action.payload.
        state.isSigningUp =false;
    }).addCase(register.rejected,(state)=>{
        state.isSigningUp =false;
    }).addCase(updateProfile.pending,(state)=>{
        state.isUpdatingProfile = true;
    }).addCase(updateProfile.fulfilled,(state,action)=>{
        state.isUpdatingProfile = false;
        state.authUser = action.payload;
    }).addCase(updateProfile.rejected,(state)=>{
         state.isUpdatingProfile = false;
    })
    
    },

})
export const {setOnlineUsers} = authSlice.actions;
export default authSlice.reducer;