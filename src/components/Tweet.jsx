import React from 'react';
import Avatar from "react-avatar";
import { FaRegComment } from "react-icons/fa";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { CiBookmark } from "react-icons/ci";
import axios from "axios";
import { TWEET_API_END_POINT } from '../utils/constant';
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { getRefresh } from '../redux/tweetSlice';
import { timeSince } from "../utils/constant";
import { useState, useEffect } from "react";


const Tweet = ({ tweet }) => {
    const [tick, setTick] = useState(false);
    const { user } = useSelector(store => store.user);

    useEffect(() => {
        const interval = setInterval(() => {
            setTick(prev => !prev); // flips true/false every minute
        }, 60000);

        return () => clearInterval(interval); // cleanup
    }, []);

    const dispatch = useDispatch();

    const likeOrDislikeHandler = async (id) => {
        try {
            const res = await axios.put(`${TWEET_API_END_POINT}/like/${id}`, { id: user?._id }, {
                withCredentials: true
            })
            console.log(res);
            dispatch(getRefresh());
            toast.success(res.data.message);

        } catch (error) {
            toast.success(error.response.data.message);
            console.log(error);
        }
    }

    const deleteTweetHandler = async (id) => {
        try {
            axios.defaults.withCredentials = true;
            const res = await axios.delete(`${TWEET_API_END_POINT}/delete/${id}`);
            console.log(res);
            dispatch(getRefresh());
            toast.success(res.data.message);
        } catch (error) {
            toast.success(error.response.data.message);
            console.log(error);
        }
    }

    const isLiked = tweet?.like?.includes(user?._id);

    return (
        <div className='border-b border-gray-200 2xl:max-w-[900px] 2xl:mx-auto'>
            <div>
                <div className='flex p-3 sm:p-4'>

                    {/* Avatar */}
                    <Avatar
                        src={tweet?.userId?.profilePicture || "https://pbs.twimg.com/profile_images/1703261403237502976/W0SFbJVS_400x400.jpg"}
                        size="40"
                        round={true}
                    />

                    <div className='ml-2 w-full'>

                        {/* Header */}
                        <div className='flex flex-wrap items-center'>
                            <h1 className='font-bold text-sm sm:text-base'>
                                {tweet?.userId?.name}
                            </h1>
                            <p className='text-gray-500 text-xs sm:text-sm ml-1 break-all'>
                                {`@${tweet?.userId?.username} · ${timeSince(tweet?.createdAt)}`}
                            </p>
                        </div>

                        {/* Content */}
                        <div className='mt-1'>
                            <p className='text-sm sm:text-base break-words'>
                                {tweet?.description}
                            </p>

                            {/* MEDIA */}
                            {tweet?.media && (
                                <div className="mt-3">
                                    {tweet.media.match(/\.(mp4|webm|ogg)$/i) ? (
                                        <video
                                            src={tweet.media}
                                            controls
                                            className="rounded-lg max-h-80 sm:max-h-96 w-full"
                                        />
                                    ) : (
                                        <img
                                            src={tweet.media}
                                            alt="tweet media"
                                            className="rounded-lg max-h-80 sm:max-h-96 w-full object-cover"
                                        />
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Actions */}
                        <div className='flex justify-between items-center my-3 flex-wrap gap-2'>

                            {/* Comment */}
                            <div className='flex items-center gap-1'>
                                <div className='p-2 hover:bg-green-200 rounded-full cursor-pointer'>
                                    <FaRegComment size="18px" />
                                </div>
                                <p className='text-sm'>0</p>
                            </div>

                            {/* Like */}
                            <div className='flex items-center gap-1'>
                                <div
                                    onClick={() => likeOrDislikeHandler(tweet?._id)}
                                    className={`p-2 rounded-full cursor-pointer transition transform hover:scale-110 ${isLiked ? "hover:bg-red-100" : "hover:bg-pink-200"
                                        }`}
                                >
                                    {isLiked ? (
                                        <FaHeart className="text-red-500" size="20px" />
                                    ) : (
                                        <CiHeart size="20px" />
                                    )}
                                </div>
                                <p className='text-sm'>{tweet?.like?.length}</p>
                            </div>

                            {/* Bookmark */}
                            <div className='flex items-center gap-1'>
                                <div className='p-2 hover:bg-yellow-200 rounded-full cursor-pointer'>
                                    <CiBookmark size="20px" />
                                </div>
                                <p className='text-sm'>0</p>
                            </div>

                            {/* Delete (Owner Only) */}
                            {user?._id === tweet?.userId?._id && (
                                <div
                                    onClick={() => deleteTweetHandler(tweet?._id)}
                                    className='flex items-center'
                                >
                                    <div className='p-2 hover:bg-red-300 rounded-full cursor-pointer'>
                                        <MdOutlineDeleteOutline size="20px" />
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Tweet