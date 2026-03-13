import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'
import { AudioWaveform, MessagesSquare } from 'lucide-react'
import {axiosInstance} from '../../lib/axios.js'
import { toast } from 'react-toastify';
import axios from 'axios';

export const getUsers = createAsyncThunk('chat/getUsers',async(_,thunkAPI)=>{
 
    try {
        
        const res =await axiosInstance('/Message/users');
        return res.data.users;

    } catch (error) {
        toast.error(error.response?.data.message);
        return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
})

export const getMessages = createAsyncThunk('/chat/getMessages',async(userId,thunkAPI)=>{
    try {   
        const res = await axiosInstance.get(`/Message/${userId}`);
         console.log("data only:", res.data);
        return res.data;

    } catch (error) {
        toast.error(error?.response?.data?.message)
        return thunkAPI.rejectWithValue(error?.response?.data?.message)
        
    }
})

export const sendMessage = createAsyncThunk("chat/sendMessage",async(messageData,thunkAPI)=>{
 try {
    const {chat} =thunkAPI.getState();
    console.log("messageData",messageData)
    const res = await axiosInstance.post(`/Message/send/${chat.selectedUser._id}`,messageData)
    return res.data;
 } catch (error) {
    toast.error(error.response?.data?.message);
    return thunkAPI.rejectWithValue(error.response?.data?.message);
 }
})


const chatSlice = createSlice({
    name:"chat",
    initialState:{
        messages:[],
        users:[],
        selectedUser:null,
        isUserLoading :false,
        isMessageLoading:false,

    },
    reducers:{
        setSelectedUser:(state,action)=>{
        state.selectedUser = action.payload
        },
        pushNewMessage: (state,action)=>{
            state.messages.push(action.payload)
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(getUsers.pending,(state,action)=>{
            state.isUserLoading = true;
        }).
        addCase(getUsers.fulfilled,(state,action)=>{
            state.users = action.payload;
            state.isUserLoading =false;
        }).
        addCase(getUsers.rejected,(state,action)=>{
            state.isUserLoading = false;
        }).
        addCase(getMessages.pending,(state,action)=>{
            state.isMessageLoading =true;
        }).
        addCase(getMessages.fulfilled,(state,action)=>{
            state.messages = action.payload.Messages;
            // console.log("get message fullfilled req",action.payload);
            state.isMessageLoading = false;
        }).
        addCase(getMessages.rejected,(state,action)=>{
            state.isMessageLoading = false;
        }).
        addCase(sendMessage.fulfilled,(state,action)=>{
            state.messages.push(action.payload); 
        })
    }
})

export const {setSelectedUser,pushNewMessage} =chatSlice.actions;
export default chatSlice.reducer;