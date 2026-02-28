import React, { useState, useMemo } from 'react';
import { CiSearch } from "react-icons/ci";
import Avatar from "react-avatar";
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const RightSidebarSkeleton = ({ mobile }) => {
    return (
        <div
            className={
                mobile
                    ? "w-full h-full overflow-y-auto"
                    : "hidden md:block md:w-[35%] lg:w-[30%] 2xl:w-[25%] sticky top-0 h-screen overflow-y-auto"
            }
        >
            {/* Search bar skeleton */}
            <div className="p-3">
                <div className="h-10 rounded-full shimmer" />
            </div>

            {/* Who to follow card */}
            <div className="p-4 bg-gray-100 rounded-2xl my-4 mx-3">
                <div className="w-32 h-5 shimmer rounded mb-4" />

                {[...Array(3)].map((_, index) => (
                    <div key={index} className="flex items-center justify-between my-4">

                        <div className="flex items-center">
                            <div className="w-10 h-10 rounded-full shimmer" />
                            <div className="ml-3">
                                <div className="w-24 h-4 shimmer rounded mb-2" />
                                <div className="w-16 h-3 shimmer rounded" />
                            </div>
                        </div>

                        <div className="w-16 h-7 rounded-full shimmer" />
                    </div>
                ))}
            </div>
        </div>
    );
};

// const RightSidebar = ({ otherUsers }) => {
const RightSidebar = ({ otherUsers, mobile = false, onUserClick }) => {

    const [searchTerm, setSearchTerm] = useState("");

    const { loadingOtherUsers } = useSelector(store => store.user);

    const filteredUsers = useMemo(() => {
        return otherUsers?.filter((user) =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.username.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [otherUsers, searchTerm]);

     if (loadingOtherUsers) {
        return <RightSidebarSkeleton mobile={mobile} />;
    }

    return (
        <div
            className={
                mobile
                    ? "w-full h-full overflow-y-auto"
                    : "hidden md:block md:w-[35%] lg:w-[30%] 2xl:w-[25%] sticky top-0 h-screen overflow-y-auto"
            }
        >
            <div className='flex items-center p-2 sm:p-3 bg-gray-100 rounded-full w-full'>
                <CiSearch size="20px" />
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className='bg-transparent outline-none px-2 w-full text-sm sm:text-base'
                    placeholder='Search users'
                />
            </div>
            <div className='p-3 sm:p-4 bg-gray-100 rounded-2xl my-4'>
                <h1 className='font-bold text-base sm:text-lg'>Who to follow</h1>
                {
                    filteredUsers?.map((user) => {
                        return (
                            <div key={user?._id} className='flex flex-wrap items-center justify-between gap-2 my-3'>
                                <div className='flex'>
                                    <div>
                                        <Avatar
                                            src={user?.profilePicture}
                                            name={user?.name}
                                            size="40"
                                            round={true}
                                        />
                                    </div>
                                    <div className='ml-2'>
                                        <h1 className='font-bold text-sm sm:text-base'>{user?.name}</h1>
                                        <p className='text-xs sm:text-sm text-gray-600'>{`@${user?.username}`}</p>
                                    </div>
                                </div>
                                <div>
                                    <Link
                                        to={`/profile/${user?._id}`}
                                        onClick={() => {
                                            if (onUserClick) onUserClick();
                                        }}>
                                        <button className='px-3 sm:px-4 py-1 text-sm sm:text-base bg-black text-white rounded-full cursor-pointer'>Profile</button>
                                    </Link>
                                </div>
                            </div>
                        )
                    })
                }



            </div>
        </div>
    )
}

export default RightSidebar