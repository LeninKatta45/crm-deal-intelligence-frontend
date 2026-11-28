import axios from 'axios';
import { createClient } from './supabase';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(async (config) => {
    console.log("DEBUG: Interceptor starting...");
    try {
        console.log("DEBUG: creating/getting supabase client...");
        const supabase = createClient();

        console.log("DEBUG: calling getSession...");
        // Add a timeout to getSession to prevent indefinite hang
        const getSessionPromise = supabase.auth.getSession();
        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error("getSession timeout")), 5000));

        const { data } = await Promise.race([getSessionPromise, timeoutPromise]) as any;

        console.log("DEBUG: Session retrieved", data?.session ? "Active" : "None");
        if (data?.session?.access_token) {
            config.headers.Authorization = `Bearer ${data.session.access_token}`;
        }
    } catch (e) {
        console.warn("DEBUG: Interceptor warning", e);
    }
    console.log("DEBUG: Interceptor finishing...");
    return config;
});

export default api;
