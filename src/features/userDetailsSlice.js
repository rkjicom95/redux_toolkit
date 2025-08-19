import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// API Base URL
const API_URL = "https://66d0266e181d059277dd70ca.mockapi.io/crud";

// read data
export const getUserDetails = createAsyncThunk(
  "userDetails/getUserDetails",
  async (args, { rejectWithValue }) => {
    try {
      const response = await axios.get(API_URL);
      //   console.log("resultttt", response.data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// create user
export const createUser = createAsyncThunk(
  "userDetails/createUser",
  async (data, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_URL, data);
      // console.log("createUser", response.data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// Delete User
export const deleteUser = createAsyncThunk(
  "userDetails/deleteUser",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`${API_URL}/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// Edit User
export const editUser = createAsyncThunk(
  "userDetails/editUser",
  async (data, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/${data.id}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const userDetails = createSlice({
  name: "userDetails",
  initialState: {
    users: [],
    filteredUsers: [],
    searchData: [],
    loading: false,
    error: "",
  },
  reducers: {
    searchUser: (state, action) => {
      if (action.payload === "") {
        state.filteredUsers = state.users; // search empty → सभी users
      } else {
        state.filteredUsers = state.users.filter((user) =>
          user.name.toLowerCase().includes(action.payload.toLowerCase())
        );
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUserDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(getUserDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(getUserDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users.push(action.payload);
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.filter(
          (user) => user.id !== action.payload.id
        );
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(editUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(editUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.map((user) =>
          user.id === action.payload.id ? action.payload : user
        );
      })
      .addCase(editUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default userDetails.reducer;
export const { searchUser } = userDetails.actions;
