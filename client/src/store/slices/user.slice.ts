import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import authService from "@/services/auth.service.ts";
import type {
  ICurrentUser,
  ILoginBody,
} from "@/services/auth.service.interfaces.ts";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import userService from "@/services/user.service.ts";
import type { ICurrentUserUpdateBody } from "@/services/user.service.interfaces.ts";

interface UserState {
  user: ICurrentUser | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

const initialState: UserState = {
  user: null,
  isLoading: false,
  error: null,
  isAuthenticated: false,
};

export const loginUser = createAsyncThunk(
  "user/login",
  async (data: ILoginBody, { rejectWithValue }) => {
    try {
      const { rememberMe, ...modData } = data;
      const response = await authService.login(modData);
      if (rememberMe) {
        localStorage.setItem("accessToken", response.accessToken);
      } else {
        sessionStorage.setItem("accessToken", response.accessToken);
      }
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const logoutUser = createAsyncThunk(
  "user/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await authService.logout();
      if (response.success) {
        localStorage.removeItem("accessToken");
        sessionStorage.removeItem("accessToken");
      }
      return true;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const fetchCurrentUser = createAsyncThunk(
  "user/fetchCurrent",
  async (_, { rejectWithValue }) => {
    try {
      return authService.getCurrentUser();
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const updateUser = createAsyncThunk(
  "user/update",
  async (data: ICurrentUserUpdateBody, { rejectWithValue }) => {
    try {
      return await userService.updateCurrentUser(data);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state) => {
        state.isLoading = false;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.isAuthenticated = false;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = {
          ...action.payload,
          roles: action.payload.roles.map((r) => r.name),
        };
        state.isAuthenticated = true;
      })
      .addCase(fetchCurrentUser.rejected, (state, action) => {
        state.user = null;
        state.isAuthenticated = false;
        state.error = action.payload as string;
      })
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = {
          ...action.payload,
          roles: action.payload.roles.map((r) => r.name),
        };
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export default userSlice.reducer;
