import axios from "axios";


const api = axios.create({
    baseURL: "http://localhost:3015",
    headers: {
        "Content-Type": "application/json"
    }
});

//register verify send otp Post method

export const sendOtp = (email) => {
    return api.post("/auth/regsitration", { email });
}

//signup Post method

export const signupUser = (signupData) => {
    return api.post("/auth/signup", signupData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};

//Login Post method

export const loginUser = (loginData) => {
    return api.post("/auth/login", loginData);
};

//forgot password otp post method

export const forgotPasswordOtp = (email) => {
    return api.post("/auth/forget-password", { email });
}

// Verify Reset OTP & Set New Password Post method
export const verifyResetOtp = (resetData) => {
    return api.post("/auth/verify-reset-otp", resetData);
};

//user list dispaly get method

export const getUserProfile = () => {
    const token = localStorage.getItem("token");
    return api.get("/auth/getuser", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};


//blog display with Filters (User & Category) get method 

export const getBlogs = (userId = '', category = 'All') => {
    const token = localStorage.getItem("token");

    const catParam = category === 'All' ? '' : category;

    return api.get(`/blog/get?userid=${userId}&category=${catParam}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};

//view blog by user id get method
export const getBlogsByUserId = (userId) => {
    const token = localStorage.getItem("token");
    return api.get('/blog/getbloguser', {
        params: {
            userId: userId
        },
        headers: { Authorization: `Bearer ${token}` }
    });
};


// create blog post method
export const createBlogApi = (formData) => {
    const token = localStorage.getItem("token");

    return api.post("/blog/posts", formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`
        }
    });
};

// Get Logged In User Details and Blogs GET method
export const getLoginUser = () => {
    const token = localStorage.getItem("token");
    return api.get("/blog/loginuser", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};

// Logout user API (POST method)
export const logoutUserApi = () => {
    return api.post("/auth/logout");
};

// Delete blog delete method
export const deleteBlogApi = (blogId) => {
    const token = localStorage.getItem("token");
    return api.delete(`/blog/delete?blogId=${blogId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};

// Update user profile Patch method
export const updateProfileApi = (formData) => {
    const token = localStorage.getItem("token");
    return api.patch("/auth/updateprofile", formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`
        }
    });
};

//Edit blog patch method
export const editBlogApi = (blogId, formData) => {
    const token = localStorage.getItem("token");
    return api.patch(`/blog/editdata?blogId=${blogId}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`
        }
    });
};

// Like a blog post method
export const likeBlogApi = (blogId) => {
    const token = localStorage.getItem("token");
    return api.post("/blog/like/post", {}, {
        params: {
            blogId: blogId
        },
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};


// Get User Likes GET method
export const getUserLikesApi = () => {
    const token = localStorage.getItem("token");
    return api.get("/blog/like/get", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};

// Dislike a blog DELETE method
export const dislikeBlogApi = (blogId) => {
    const token = localStorage.getItem("token");
    return api.delete("/blog/like/delete", {
        params: {
            blogId: blogId
        },
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};