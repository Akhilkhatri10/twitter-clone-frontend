import axios from "axios";
import { USER_API_END_POINT } from "../utils/constant";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getMyProfile, setProfileLoading, setTweetCount } from "../redux/userSlice";

const useGetProfile = (id) => {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchMyProfile = async () => {
            try {
                dispatch(setProfileLoading(true));

                const res = await axios.get(`${USER_API_END_POINT}/profile/${id}`, {
                    withCredentials: true
                });
                console.log(res);
                dispatch(getMyProfile(res.data.user));
                dispatch(setTweetCount(res.data.tweetCount));
            } catch (error) {
                console.log(error);
            } finally {
                dispatch(setProfileLoading(false));
            }
        }
        fetchMyProfile();
    }, [id]);
};
export default useGetProfile;