const BASE_URL = import.meta.env.VITE_API_URL;

export const USER_API_END_POINT = `${BASE_URL}/api/v1/user`;
export const TWEET_API_END_POINT = `${BASE_URL}/api/v1/tweet`;

export const timeSince = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);

    if (seconds < 60) {
        return `${seconds}s`;
    }

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) {
        return `${minutes}m`;
    }

    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
        return `${hours}h`;
    }

    const days = Math.floor(hours / 24);
    return `${days}d`;
};