import React from 'react';
import { IoMdArrowBack } from "react-icons/io";
import { Link, useParams } from 'react-router-dom';
import Avatar from "react-avatar";
import { useSelector, useDispatch } from "react-redux";
import useGetProfile from '../hooks/useGetProfile';
import axios from "axios";
import { USER_API_END_POINT } from '../utils/constant';
import toast from "react-hot-toast"
import { followingUpdate, getUser, setProfile, setTweetCount } from '../redux/userSlice';
import { getRefresh } from '../redux/tweetSlice';
import { useState } from 'react';


const ProfileSkeleton = () => {
    return (
        <div className="
      w-full
      sm:w-[90%]
      md:w-[80%]
      lg:w-[50%]
      2xl:w-[45%]
      mx-auto
      border-l border-r border-t border-gray-200
      animate-pulse
    ">

            {/* Header */}
            <div className="flex items-center py-3 px-3">
                <div className="w-8 h-8 bg-gray-300 rounded-full mr-3" />
                <div>
                    <div className="w-32 h-4 bg-gray-300 rounded mb-2" />
                    <div className="w-20 h-3 bg-gray-200 rounded" />
                </div>
            </div>

            {/* Cover */}
            <div className="relative">
                <div className="w-full h-36 sm:h-44 lg:h-48 bg-gray-300" />

                {/* Avatar */}
                <div className="absolute -bottom-12 sm:-bottom-14 lg:-bottom-16 left-4 sm:left-5">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 bg-gray-300 rounded-full border-4 border-white" />
                </div>
            </div>

            {/* Button */}
            <div className="text-right m-4">
                <div className="w-28 h-8 bg-gray-300 rounded-full ml-auto" />
            </div>

            {/* Name + Username */}
            <div className="mt-8 sm:mt-10 mx-4 sm:mx-5">
                <div className="w-40 h-5 bg-gray-300 rounded mb-2" />
                <div className="w-24 h-4 bg-gray-200 rounded" />
            </div>

            {/* Bio */}
            <div className="m-4 space-y-2">
                <div className="w-full h-4 bg-gray-200 rounded" />
                <div className="w-5/6 h-4 bg-gray-200 rounded" />
            </div>

        </div>
    );
};


const Profile = () => {

    const [openEdit, setOpenEdit] = useState(false);
    const [editName, setEditName] = useState("");
    const [editBio, setEditBio] = useState("");
    const [loading, setLoading] = useState(false);
    const [profilePicture, setProfilePicture] = useState(null);
    const [profilePreview, setProfilePreview] = useState(null);

    const [coverPhoto, setCoverPhoto] = useState(null);
    const [coverPreview, setCoverPreview] = useState(null);
    const { user, profile, tweetCount, loadingProfile } = useSelector(store => store.user);
    const { id } = useParams();
    useGetProfile(id);
    const dispatch = useDispatch();

    const followAndUnfollowHandler = async () => {
        if (user?.following?.includes(id)) {
            // unfollow
            try {
                axios.defaults.withCredentials = true;
                const res = await axios.post(`${USER_API_END_POINT}/unfollow/${id}`, { id: user?._id });
                console.log(res);
                dispatch(followingUpdate(id));
                dispatch(getRefresh());
                toast.success(res.data.message);
            } catch (error) {
                toast.error(error.response.data.message);
                console.log(error);
            }

        } else {
            // follow
            try {
                axios.defaults.withCredentials = true;
                const res = await axios.post(`${USER_API_END_POINT}/follow/${id}`, { id: user?._id });
                console.log(res);
                dispatch(followingUpdate(id));
                dispatch(getRefresh());
                toast.success(res.data.message);
            } catch (error) {
                toast.error(error.response.data.message);
                console.log(error);
            }
        }
    }


    const handleUpdateProfile = async () => {
        try {
            setLoading(true);

            const formData = new FormData();

            formData.append("name", editName);
            formData.append("bio", editBio);

            if (profilePicture) {
                formData.append("profilePicture", profilePicture);
            }

            if (coverPhoto) {
                formData.append("coverPhoto", coverPhoto);
            }

            const res = await axios.put(
                `${USER_API_END_POINT}/update-profile`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    },
                    withCredentials: true
                }
            );

            dispatch(getUser(res.data.user));
            dispatch(setProfile(res.data.user));
            toast.success("Profile updated successfully");
            setOpenEdit(false);

        } catch (error) {
            toast.error(error?.response?.data?.message || "Update failed");
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    if (loadingProfile || !profile) {
        return <ProfileSkeleton />;
    }

    return (
        <div className='
    w-full
    sm:w-[90%]
    md:w-[80%]
    lg:w-[50%]   /* your original stays */
    2xl:w-[45%]
    mx-auto
    border-l border-r border-t border-gray-200
'>            <div className='flex items-center py-2'>
                <Link to="/" className='p-2 rounded-full hover:bg-gray-100 hover:cursor-pointer'>
                    <IoMdArrowBack size="24px" />
                </Link>
                <div className='ml-2'>
                    <h1 className='font-bold text-base sm:text-lg'>{profile?.name}</h1>
                    <p className='text-gray-500 text-xs sm:text-sm'>{tweetCount} {tweetCount === 1 ? "Tweet" : "Tweets"}</p>
                </div>
            </div>
            <div className="relative">
                {/* Cover Photo */}
                <img
                    src={
                        profile?.coverPhoto ||
                        "https://images.unsplash.com/photo-1503264116251-35a269479413?q=80&w=1470&auto=format&fit=crop"
                    }
                    alt="cover"
                    className="w-full h-36 sm:h-44 lg:h-48 object-cover"
                />

                {/* Profile Picture */}
                <div className="absolute -bottom-12 sm:-bottom-14 lg:-bottom-16 left-4 sm:left-5 border-4 border-white rounded-full">                    <Avatar
                    src={profile?.profilePicture}
                    size="128"
                    round={true}
                />
                </div>
            </div>
            <div className='text-right m-4'>
                {
                    profile?._id === user?._id ? (
                        <button
                            onClick={() => {
                                setEditName(profile?.name || "");
                                setEditBio(profile?.bio || "");
                                setOpenEdit(true);
                            }}
                            className='px-4 py-1 hover:bg-gray-200 rounded-full border border-gray-400 cursor-pointer'
                        >
                            Edit Profile
                        </button>
                    ) : (
                        <button onClick={followAndUnfollowHandler} className='px-4 py-1 bg-black text-white rounded-full cursor-pointer'>{user.following.includes(id) ? "Following" : "Follow"}</button>
                    )
                }
            </div>
            <div className='mt-8 sm:mt-10 mx-4 sm:mx-5'>
                <h1 className='font-bold text-lg sm:text-xl'>{profile?.name}</h1>
                <p>{`@${profile?.username}`}</p>
            </div>
            <div className='m-4 text-sm'>
                <p>{profile?.bio}</p>
            </div>

            {openEdit && (
                <div className="fixed inset-0 bg-black/80 bg-opacity-40 flex items-center justify-center z-50">
                    <div className="bg-white p-4 sm:p-6 rounded-lg w-[90%] sm:w-[400px] max-h-[90vh] overflow-y-auto flex flex-col">
                        <h2 className="text-xl font-bold mb-4">Edit Profile</h2>

                        <input
                            type="text"
                            placeholder="Name"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="border w-full p-2 mb-3"
                        />

                        <textarea
                            placeholder="Bio"
                            value={editBio}
                            onChange={(e) => setEditBio(e.target.value)}
                            className="border w-full p-2 mb-3"
                        />

                        <label className="cursor-pointer text-sm font-semibold my-2">
                            Update Profile Picture
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (!file) return;

                                    if (!file.type.startsWith("image/")) {
                                        toast.error("Please select a valid image file.");
                                        return;
                                    }

                                    if (file.size > 2 * 1024 * 1024) {
                                        toast.error("Image size should be less than 2MB.");
                                        return;
                                    }

                                    setProfilePicture(file);
                                    setProfilePreview(URL.createObjectURL(file));
                                }}
                                className="hidden"
                            />
                        </label>

                        {profilePreview && (
                            <div className="flex flex-col items-center my-4 relative">
                                <img
                                    src={profilePreview}
                                    alt="profile preview"
                                    className="w-24 h-24 rounded-full object-cover border-2 border-gray-300"
                                />

                                <button
                                    type="button"
                                    onClick={() => {
                                        setProfilePicture(null);
                                        setProfilePreview(null);
                                    }}
                                    className="absolute top-0 right-[35%] bg-black text-white rounded-full w-6 h-6 text-xs flex items-center justify-center"
                                >
                                    ✕
                                </button>
                            </div>
                        )}

                        <label className="cursor-pointer text-sm font-semibold my-2">
                            Update Cover Photo
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (!file) return;

                                    if (!file.type.startsWith("image/")) {
                                        toast.error("Please select a valid image file.");
                                        return;
                                    }

                                    if (file.size > 2 * 1024 * 1024) {
                                        toast.error("Image size should be less than 2MB.");
                                        return;
                                    }

                                    setCoverPhoto(file);
                                    setCoverPreview(URL.createObjectURL(file));
                                }}
                                className="hidden"
                            />
                        </label>

                        {coverPreview && (
                            <div className="flex flex-col items-center my-4 relative">
                                <img
                                    src={coverPreview}
                                    alt="cover preview"
                                    className="w-full h-32 object-cover rounded-md border-2 border-gray-300"
                                />

                                <button
                                    type="button"
                                    onClick={() => {
                                        setCoverPhoto(null);
                                        setCoverPreview(null);
                                    }}
                                    className="absolute top-2 right-2 bg-black text-white rounded-full w-6 h-6 text-xs flex items-center justify-center"
                                >
                                    ✕
                                </button>
                            </div>
                        )}
                        <div className="flex justify-end mt-4 gap-4">
                            <button onClick={() => setOpenEdit(false)} className='cursor-pointer bg-gray-300 hover:bg-gray-400 px-4 py-1 rounded'>Cancel</button>
                            <button
                                onClick={handleUpdateProfile}
                                disabled={loading}
                                className={`px-4 py-1 rounded text-white flex items-center justify-center gap-2 cursor-pointer
  ${loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"}`}
                            >
                                {loading && (
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                )}
                                {loading ? "Saving..." : "Save"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Profile