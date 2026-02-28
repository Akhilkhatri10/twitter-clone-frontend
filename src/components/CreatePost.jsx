import React, { useState } from 'react';
import Avatar from "react-avatar";
import { CiImageOn } from "react-icons/ci";
import axios from "axios";
import { TWEET_API_END_POINT } from "../utils/constant";
import toast from "react-hot-toast"
import { useSelector, useDispatch } from "react-redux";
import { addTweet, getAllTweets, getIsActive, getRefresh } from '../redux/tweetSlice';


const CreatePostSkeleton = () => {
    return (
        <div className='w-full 2xl:max-w-[900px] 2xl:mx-auto'>

            {/* Tabs Skeleton */}
            <div className='flex items-center justify-evenly border-b border-gray-200'>
                <div className="w-full text-center px-4 py-3">
                    <div className="h-4 w-20 mx-auto shimmer rounded" />
                </div>
                <div className="w-full text-center px-4 py-3">
                    <div className="h-4 w-24 mx-auto shimmer rounded" />
                </div>
            </div>

            {/* Input Section Skeleton */}
            <div>
                <div className='flex items-start sm:items-center p-4 gap-3'>

                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full shimmer" />

                    {/* Input line */}
                    <div className="flex-1">
                        <div className="h-5 w-3/4 shimmer rounded" />
                    </div>
                </div>

                {/* Bottom Section */}
                <div className='flex items-center justify-between p-4 border-b border-gray-300'>

                    {/* Image icon placeholder */}
                    <div className="w-6 h-6 shimmer rounded" />

                    {/* Post button placeholder */}
                    <div className="w-20 h-8 shimmer rounded-full" />
                </div>
            </div>

        </div>
    );
};


const CreatePost = () => {
    const [description, setDescription] = useState("");
    const [media, setMedia] = useState(null);
    const [preview, setPreview] = useState(null);
    const { user, profile } = useSelector(store => store.user);
    const { isActive } = useSelector(store => store.tweet);
    const dispatch = useDispatch();

    const submitHandler = async () => {
        try {
            const formData = new FormData();
            formData.append("description", description);
            formData.append("id", user?._id);

            if (media) {
                formData.append("media", media);
            }

            const res = await axios.post(
                `${TWEET_API_END_POINT}/create`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    },
                    withCredentials: true
                }
            );

            dispatch(addTweet(res.data.tweet));

            if (res.data.success) {
                toast.success(res.data.message);
            }

            setDescription("");
            setMedia(null);
            setPreview(null);

        } catch (error) {
            toast.error(error?.response?.data?.message);
            console.log(error);
        }
    };
    

    const forYouHandler = () => {
        dispatch(getIsActive(true));
    }

    const followingHandler = () => {
        dispatch(getIsActive(false));
    }

    // if (!user || !profile) {
    //     return <CreatePostSkeleton />;
    // }

    
    return (
        <div className='w-full 2xl:max-w-[900px] 2xl:mx-auto'>
            <div>

                {/* Tabs */}
                <div className='flex items-center justify-evenly border-b border-gray-200'>
                    <div
                        onClick={forYouHandler}
                        className={`${isActive ? "border-b-4 border-blue-600" : "border-b-4 border-transparent"} 
                    cursor-pointer hover:bg-gray-200 w-full text-center 
                    px-2 sm:px-4 py-2 sm:py-3`}
                    >
                        <h1 className='font-semibold text-gray-600 text-sm sm:text-base lg:text-lg'>
                            For you
                        </h1>
                    </div>

                    <div
                        onClick={followingHandler}
                        className={`${!isActive ? "border-b-4 border-blue-600" : "border-b-4 border-transparent"} 
                    cursor-pointer hover:bg-gray-200 w-full text-center 
                    px-2 sm:px-4 py-2 sm:py-3`}
                    >
                        <h1 className='font-semibold text-gray-600 text-sm sm:text-base lg:text-lg'>
                            Following
                        </h1>
                    </div>
                </div>

                {/* Input Section */}
                <div>
                    <div className='flex items-start sm:items-center p-3 sm:p-4 gap-2'>
                        <Avatar
                            src={profile?.profilePicture || "https://pbs.twimg.com/profile_images/1703261403237502976/W0SFbJVS_400x400.jpg"}
                            size="40"
                            round={true}
                        />

                        <input
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className='w-full outline-none border-none 
                                   text-base sm:text-lg lg:text-xl'
                            type="text"
                            placeholder='What is happening?!'
                        />
                    </div>

                    {/* Bottom Section */}
                    <div className='flex flex-wrap items-center justify-between gap-3 p-3 sm:p-4 border-b border-gray-300'>

                        {/* Media Upload */}
                        <div className="relative">
                            <label className="cursor-pointer text-blue-500 hover:text-blue-600">
                                <CiImageOn size="22px" />
                                <input
                                    type="file"
                                    accept="image/*,video/*"
                                    className="hidden"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (!file) return;

                                        if (file.size > 5 * 1024 * 1024) {
                                            toast.error("File must be under 5MB");
                                            return;
                                        }

                                        setMedia(file);
                                        setPreview(URL.createObjectURL(file));
                                    }}
                                />
                            </label>
                        </div>

                        {/* Post Button */}
                        <button
                            onClick={submitHandler}
                            className='bg-[#1D9BF0] 
                                   px-3 sm:px-4 
                                   py-1 
                                   text-sm sm:text-base lg:text-lg 
                                   text-white 
                                   rounded-full 
                                   cursor-pointer'
                        >
                            Post
                        </button>

                        {/* Preview Section */}
                        {preview && (
                            <div className="w-full mt-3">
                                {media.type.startsWith("image") ? (
                                    <img
                                        src={preview}
                                        alt="preview"
                                        className="max-h-60 w-full sm:w-auto rounded-lg object-cover"
                                    />
                                ) : (
                                    <video
                                        src={preview}
                                        controls
                                        className="max-h-60 w-full sm:w-auto rounded-lg"
                                    />
                                )}

                                <button
                                    onClick={() => {
                                        setMedia(null);
                                        setPreview(null);
                                    }}
                                    className="text-red-500 text-sm mt-2"
                                >
                                    Remove
                                </button>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default CreatePost