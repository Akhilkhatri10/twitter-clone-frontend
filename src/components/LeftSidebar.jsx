import React, { useState } from 'react';
import { CiHome } from "react-icons/ci";
import { CiHashtag } from "react-icons/ci";
import { IoIosNotificationsOutline } from "react-icons/io";
import { CiUser } from "react-icons/ci";
import { CiBookmark } from "react-icons/ci";
import { AiOutlineLogout } from "react-icons/ai";
import { HiOutlineUserGroup } from "react-icons/hi";
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from '../utils/constant';
import toast from "react-hot-toast"
import { getMyProfile, getOtherUsers, getUser } from '../redux/userSlice';
import RightSidebar from './RightSidebar';

 const LeftSidebarSkeleton = () => {
        return (
            <div className="hidden md:block md:w-[25%] lg:w-[20%] 2xl:w-[18%] sticky top-0 h-screen p-4">

                {/* Logo placeholder */}
                <div className="w-6 h-6 shimmer rounded mb-6" />

                {/* Menu Items */}
                {[...Array(6)].map((_, index) => (
                    <div key={index} className="flex items-center my-4">
                        <div className="w-6 h-6 shimmer rounded-full" />
                        <div className="ml-3 w-24 h-4 shimmer rounded" />
                    </div>
                ))}

                {/* Button */}
                <div className="w-full h-10 shimmer rounded-full mt-6" />
            </div>
        );
    };

const LeftSidebar = () => {

    const [showMobileRight, setShowMobileRight] = useState(false);

    const { user, otherUsers } = useSelector(store => store.user);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`);
            dispatch(getUser(null));
            dispatch(getOtherUsers(null));
            dispatch(getMyProfile(null));
            navigate('/login');
            toast.success(res.data.message);
        } catch (error) {
            console.log(error);
        }
    }


    if (!user) {
        return <LeftSidebarSkeleton />;
    }

    return (
        <>

            <div className='
    hidden md:block
    md:w-[25%]
    lg:w-[20%]
    2xl:w-[18%]
    sticky
    top-0
    h-screen
    overflow-y-auto
'>
                <div className='ml-5'>
                    <img className='cursor-pointer' width={"24px"} src="https://img.freepik.com/premium-vector/twitter-new-x-logo-design-vector_1340851-70.jpg?semt=ais_user_personalization&w=740&q=80" alt="twitter-logo" />
                </div>

                <div className='my-4'>
                    <Link to="/" className='flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full'>
                        <div>
                            <CiHome size="24px" />
                        </div>
                        <h1 className='font-bold text-base xl:text-lg ml-2'>Home</h1>
                    </Link>
                    <div className='flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full'>
                        <div>
                            <CiHashtag size="24px" />
                        </div>
                        <h1 className='font-bold text-base xl:text-lg ml-2'>Explore</h1>
                    </div>
                    <div className='flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full'>
                        <div>
                            <IoIosNotificationsOutline size="24px" />
                        </div>
                        <h1 className='font-bold text-base xl:text-lg ml-2'>Notifications</h1>
                    </div>
                    <Link to={`/profile/${user?._id}`} className='flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full'>
                        <div>
                            <CiUser size="24px" />
                        </div>
                        <h1 className='font-bold text-base xl:text-lg ml-2'>Profile</h1>
                    </Link>
                    <div className='flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full'>
                        <div>
                            <CiBookmark size="24px" />
                        </div>
                        <h1 className='font-bold text-base xl:text-lg ml-2'>Bookmarks</h1>
                    </div>
                    <div onClick={logoutHandler} className='flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full'>
                        <div>
                            <AiOutlineLogout size="24px" />
                        </div>
                        <h1 className='font-bold text-base xl:text-lg ml-2'>Logout</h1>
                    </div>
                    <button className='px-4 py-2 border-none text-md bg-[#1D9BF0] w-full rounded-full text-white font-bold'>Post</button>
                </div>
            </div>

            <div className='
    hidden sm:flex lg:hidden
    flex-col
    w-[10%]
    items-center
    py-4
    border-r border-gray-200
'>
                <Link to="/" className='p-3 hover:bg-gray-200 rounded-full'>
                    <CiHome size="24px" />
                </Link>

                <Link to={`/profile/${user?._id}`} className='p-3 hover:bg-gray-200 rounded-full'>
                    <CiUser size="24px" />
                </Link>

                <div onClick={logoutHandler} className='p-3 hover:bg-gray-200 rounded-full cursor-pointer'>
                    <AiOutlineLogout size="24px" />
                </div>
            </div>

            <div className='
    fixed bottom-0 left-0 right-0
    sm:hidden
    bg-white
    border-t border-gray-200
    flex justify-around items-center
    py-2
    z-50
'>
                <Link to="/" className='p-2'>
                    <CiHome size="24px" />
                </Link>

                <div
                    onClick={() => setShowMobileRight(true)}
                    className='p-2 cursor-pointer'
                >
                    <HiOutlineUserGroup size="24px" />
                </div>

                <Link to={`/profile/${user?._id}`} className='p-2'>
                    <CiUser size="24px" />
                </Link>

                <div onClick={logoutHandler} className='p-2 cursor-pointer'>
                    <AiOutlineLogout size="24px" />
                </div>
            </div>

            {showMobileRight && (
                <div className="fixed inset-0 z-50 bg-white p-4 overflow-y-auto">
                    <div className="flex justify-end mb-4">
                        <button
                            onClick={() => setShowMobileRight(false)}
                            className="text-xl font-bold"
                        >
                            ✕
                        </button>
                    </div>

                    <RightSidebar
                        otherUsers={otherUsers}
                        mobile={true}
                        onUserClick={() => setShowMobileRight(false)}
                    />
                </div>
            )}

        </>
    )
}

export default LeftSidebar