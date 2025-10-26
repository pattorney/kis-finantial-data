import { create } from "zustand";

export const useAuthStateStore = create((set) => ({
    accessToken: "",
    tokenType: "",
    expiresIn: null,
    accessTokenTokenExpired: "",
    setAccessToken: (accessToken) => set({ accessToken }),    
}));

