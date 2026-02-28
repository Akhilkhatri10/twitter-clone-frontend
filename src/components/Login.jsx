import React, { useState } from 'react';
import axios from "axios";
import { USER_API_END_POINT } from "../utils/constant";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getUser } from '../redux/userSlice';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [profilePicture, setProfilePicture] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const submitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isLogin) {
                const res = await axios.post(
                    `${USER_API_END_POINT}/login`,
                    { email, password },
                    {
                        headers: { 'Content-Type': "application/json" },
                        withCredentials: true
                    }
                );

                dispatch(getUser(res?.data?.user));

                if (res.data.success) {
                    navigate("/");
                    toast.success(res.data.message);
                }

            } else {
                const formData = new FormData();
                formData.append("name", name);
                formData.append("username", username);
                formData.append("email", email);
                formData.append("password", password);

                if (profilePicture) {
                    formData.append("profilePicture", profilePicture);
                }

                const res = await axios.post(
                    `${USER_API_END_POINT}/register`,
                    formData,
                    {
                        headers: { "Content-Type": "multipart/form-data" },
                        withCredentials: true
                    }
                );

                if (res.data.success) {
                    setIsLogin(true);
                    toast.success(res.data.message);
                }
            }

        } catch (error) {
            toast.error(error?.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };


    const loginSignupHandler = () => {
        setIsLogin(!isLogin);
        setProfilePicture(null);
        setPreview(null);
    };

    return (
        <div className='min-h-screen w-full flex items-center justify-center px-4'>
            <div className='
    flex flex-col lg:flex-row
    items-center justify-evenly
    w-full sm:w-[90%] md:w-[80%] lg:w-[80%]
    2xl:w-[65%]
    gap-8
'>
                <div>
                    <img className='hidden lg:block w-48 xl:w-64' src="https://img.freepik.com/premium-vector/twitter-new-x-logo-design-vector_1340851-70.jpg?semt=ais_user_personalization&w=740&q=80" alt="twitter-logo" />
                </div>
                <div>
                    <div className='my-5'>
                        <h1 className='font-bold text-3xl sm:text-4xl lg:text-6xl'>
                            Happening now.
                        </h1>
                    </div>

                    <h1 className='mt-4 mb-2 text-2xl font-bold'>{isLogin ? "Login" : "Signup"}</h1>

                    {/* <form onSubmit={submitHandler} className='flex flex-col w-[55%]'>
                        {
                            !isLogin && (<>
                                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Name' className="outline-blue-500 border border-gray-800 px-3 py-2 rounded-full my-1 font-semibold" />
                                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder='Username' className="outline-blue-500 border border-gray-800 px-3 py-2 rounded-full my-1 font-semibold" />
                            </>)
                        }
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' className="outline-blue-500 border border-gray-800 px-3 py-2 rounded-full my-1 font-semibold" />

                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Password' className="outline-blue-500 border border-gray-800 px-3 py-2 rounded-full my-1 font-semibold" />

                        <button className='bg-[#1D9BF0] border-none py-2 my-4 rounded-full text-lg text-white cursor-pointer'>{isLogin ? "Login" : "Create Account"}</button>

                        <h1>{isLogin ? "Do not have an account?" : "Already have an account?"} <span onClick={loginSignupHandler} className='font-bold text-blue-600 cursor-pointer'>{isLogin ? "Signup" : "Login"}</span></h1>
                    </form> */}

                    <form onSubmit={submitHandler} className='flex flex-col w-full sm:w-[80%] lg:w-[55%]'>

                        {
                            !isLogin && (
                                <>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder='Name'
                                        className="outline-blue-500 border border-gray-800 px-3 py-2 rounded-full my-1 font-semibold text-sm sm:text-base" />

                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        placeholder='Username'
                                        className="outline-blue-500 border border-gray-800 px-3 py-2 rounded-full my-1 font-semibold text-sm sm:text-base" />

                                </>
                            )
                        }

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder='Email'
                            className="outline-blue-500 border border-gray-800 px-3 py-2 rounded-full my-1 font-semibold"
                        />

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder='Password'
                            className="outline-blue-500 border border-gray-800 px-3 py-2 rounded-full my-1 font-semibold"
                        />

                        {!isLogin && (
                            <>
                                <label className="cursor-pointer text-sm font-semibold my-2">
                                    Choose Profile Picture
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (!file) return;

                                            // ✅ Allow only images
                                            if (!file.type.startsWith("image/")) {
                                                toast.error("Please select a valid image file.");
                                                return;
                                            }

                                            // ✅ Max size 2MB
                                            if (file.size > 2 * 1024 * 1024) {
                                                toast.error("Image size should be less than 2MB.");
                                                return;
                                            }

                                            setProfilePicture(file);
                                            setPreview(URL.createObjectURL(file));
                                        }}
                                        className="hidden"
                                    />
                                </label>

                                {preview && (
                                    <div className="flex flex-col items-center my-4 relative">
                                        <img
                                            src={preview}
                                            alt="preview"
                                            className="w-24 h-24 rounded-full object-cover border-2 border-gray-300"
                                        />

                                        {/* ❌ Remove Button */}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setProfilePicture(null);
                                                setPreview(null);
                                            }}
                                            className="absolute top-0 right-1 bg-black text-white rounded-full w-6 h-6 text-xs flex items-center justify-center cursor-pointer"                                        >
                                            ✕
                                        </button>
                                    </div>
                                )}
                            </>
                        )}

                        <button
                            disabled={loading}
                            className={`bg-[#1D9BF0] py-2 my-4 rounded-full text-lg text-white flex items-center justify-center gap-2 
    ${loading ? "opacity-70 cursor-not-allowed" : "cursor-pointer"}`}
                        >
                            {loading && (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            )}
                            {loading
                                ? (isLogin ? "Logging in..." : "Creating account...")
                                : (isLogin ? "Login" : "Create Account")
                            }
                        </button>

                        <h1>{isLogin ? "Do not have an account?" : "Already have an account?"} <span onClick={loginSignupHandler} className='font-bold text-blue-600 cursor-pointer'>{isLogin ? "Signup" : "Login"}</span></h1>


                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login