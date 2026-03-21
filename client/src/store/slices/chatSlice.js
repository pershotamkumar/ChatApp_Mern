import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { axiosInstance } from '../../lib/axios.js'
import { toast } from 'react-toastify';

export const getUsers = createAsyncThunk('chat/getUsers', async (_, thunkAPI) => {
    try {
        const res = await axiosInstance('/Message/users');
        return res.data.users;
    } catch (error) {
        toast.error(error.response?.data.message);
        return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
})

export const getMessages = createAsyncThunk('/chat/getMessages', async (userId, thunkAPI) => {
    try {
        const res = await axiosInstance.get(`/Message/${userId}`);
        return res.data;
    } catch (error) {
        toast.error(error?.response?.data?.message)
        return thunkAPI.rejectWithValue(error?.response?.data?.message)
    }
})

export const sendMessage = createAsyncThunk("chat/sendMessage", async (messageData, thunkAPI) => {
    try {
        const { chat } = thunkAPI.getState();
        // Sending message to the selected user's ID
        const res = await axiosInstance.post(`/Message/send/${chat.selectedUser._id}`, messageData)
        return res.data; // This returns { success: true, newMessage: {...} }
    } catch (error) {
        toast.error(error.response?.data?.message);
        return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
})

const chatSlice = createSlice({
    name: "chat",
    initialState: {
        messages: [],
        users: [],
        selectedUser: null,
        isUserLoading: false,
        isMessageLoading: false,
    },
    reducers: {
        setSelectedUser: (state, action) => {
            state.selectedUser = action.payload
        },
        pushNewMessage: (state, action) => {
        console.log("REDUX NUCLEAR PUSH:", action.payload);
        state.messages.push(action.payload);
    },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getUsers.pending, (state) => {
                state.isUserLoading = true;
            })
            .addCase(getUsers.fulfilled, (state, action) => {
                state.users = action.payload;
                state.isUserLoading = false;
            })
            .addCase(getUsers.rejected, (state) => {
                state.isUserLoading = false;
            })
            .addCase(getMessages.pending, (state) => {
                state.isMessageLoading = true;
            })
            .addCase(getMessages.fulfilled, (state, action) => {
                // Ensure this matches your backend response key (Messages)
                state.messages = action.payload.Messages || [];
                state.isMessageLoading = false;
            })
            .addCase(getMessages.rejected, (state) => {
                state.isMessageLoading = false;
            })
           .addCase(sendMessage.fulfilled, (state, action) => {
              // FIX: Push only the message object, not the whole response
              if (action.payload.newMessage) {
              state.messages.push(action.payload.newMessage);
            }
            })
    }
})

export const { setSelectedUser, pushNewMessage } = chatSlice.actions;
export default chatSlice.reducer;