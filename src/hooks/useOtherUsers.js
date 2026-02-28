import axios from "axios";
import { USER_API_END_POINT } from "../utils/constant";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getMyProfile, getOtherUsers, setOtherUsersLoading } from "../redux/userSlice";

// const useOtherUsers = (id) => {
//     const dispatch = useDispatch();
//     useEffect(() => {
//         const fetchOtherUsers = async () => {
//             try {
//                 const res = await axios.get(`${USER_API_END_POINT}/otheruser/${id}`, {
//                     withCredentials: true
//                 });
//                 console.log(res);
//                 dispatch(getOtherUsers(res.data.otherUsers));
//             } catch (error) {
//                 console.log(error);
//             }
//         }
//         fetchOtherUsers();
//     }, []);
// };

const useOtherUsers = (id) => {
    const dispatch = useDispatch();

    useEffect(() => {
        if (!id) return;

        const fetchOtherUsers = async () => {
            try {
                dispatch(setOtherUsersLoading(true));

                const res = await axios.get(
                    `${USER_API_END_POINT}/otheruser/${id}`,
                    { withCredentials: true }
                );

                dispatch(getOtherUsers(res.data.otherUsers));
            } catch (error) {
                console.log(error);
            } finally {
                dispatch(setOtherUsersLoading(false));
            }
        };

        fetchOtherUsers();
    }, [id, dispatch]);
};


export default useOtherUsers;