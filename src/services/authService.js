const BASE_URL = import.meta.env.VITE_API_BASE_URL;
export const getAccessToken = () => {
    return localStorage.getItem("accessToken") ||
           sessionStorage.getItem("accessToken");
}; 
export const signup = async (userData) => {
    const res = await fetch(
        `${BASE_URL}/auth/signup`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        }
    )
    const data = await res.json();
    if(!res.ok){
        throw new Error(data.message) 
    }
    return data
}
export const verifyOtp = async (userData) => {
    const res = await fetch(
        `${BASE_URL}/auth/verify-otp`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        }
        
    )
    const data = await res.json();
    if(!res.ok){
        throw new Error(data.message)
    }
    return data 

}
export const resendOtp = async (userData) => {
    const res = await fetch(
        `${BASE_URL}/auth/resend-otp`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        }
    )
    const data = await res.json();
    if(!res.ok){
        throw new Error(data.message)
    }
    return data

}
export const login = async (userData, rememberMe) => {
    const res = await fetch(
        `${BASE_URL}/auth/login`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        }
    )
    const data = await res.json();
    if(!res.ok){
        throw new Error(data.message)
    }
    
    if (rememberMe) {
        localStorage.setItem("accessToken", data.accessToken);
        sessionStorage.removeItem("accessToken");
    } else {
        sessionStorage.setItem("accessToken", data.accessToken);
        localStorage.removeItem("accessToken");
    }
    return data
}
export const forgotPassword = async (userData) => {
    const res = await fetch(
        `${BASE_URL}/auth/forgot-password`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        }
    )
    const data = await res.json();
    if(!res.ok){
        throw new Error(data.message)
    }
    return data
}

export const resetPassword = async (userData) => {
    const res = await fetch(
        `${BASE_URL}/auth/reset-password`,
        {
            method: "POST",
            headers:{
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        }
    )
    const data = await res.json();
    if(!res.ok){
        throw new Error(data.message)
    }
    return data
}
export const getProfile = async () => {
    const token = getAccessToken();
    if (!token) {
        throw new Error("You are not logged in");
    }
    const res = await fetch(`${BASE_URL}/auth/profile`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });
    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.message || "Failed to fetch profile");
    }
    return data;
};
export const logout = () => {
  localStorage.removeItem("accessToken");
  sessionStorage.removeItem("accessToken");
};