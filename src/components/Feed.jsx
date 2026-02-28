import React from 'react'
import CreatePost from './CreatePost.jsx'
import Tweet from './Tweet'
import { useSelector } from "react-redux";

const TweetSkeleton = () => {
  return (
    <div className='border-b border-gray-200 2xl:max-w-[900px] 2xl:mx-auto'>
      <div className='flex p-3 sm:p-4'>

        {/* Avatar */}
        <div className="w-10 h-10 rounded-full shimmer" />

        <div className='ml-3 w-full'>

          {/* Header */}
          <div className='flex items-center gap-2'>
            <div className="h-4 w-24 shimmer rounded" />
            <div className="h-3 w-20 shimmer rounded" />
          </div>

          {/* Content Lines */}
          <div className='mt-2 space-y-2'>
            <div className="h-4 w-full shimmer rounded" />
            <div className="h-4 w-5/6 shimmer rounded" />
            <div className="h-4 w-2/3 shimmer rounded" />
          </div>

          {/* Optional Media Block */}
          <div className="mt-3 h-48 sm:h-64 w-full shimmer rounded-lg" />

          {/* Actions Row */}
          <div className='flex justify-between items-center mt-4'>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full shimmer" />
              <div className="w-6 h-3 shimmer rounded" />
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full shimmer" />
              <div className="w-6 h-3 shimmer rounded" />
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full shimmer" />
              <div className="w-6 h-3 shimmer rounded" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};


const Feed = () => {
    const { tweets, loadingTweets } = useSelector(store => store.tweet);
    return (
        <div className='
            w-full                 
            sm:w-[90%]              
            md:w-[80%]             
            lg:w-[50%]              
            2xl:w-[40%]             
            mx-auto
            border border-gray-200
        '>
            <div>
                <CreatePost />
                {loadingTweets ? (
                    [...Array(5)].map((_, i) => <TweetSkeleton key={i} />)
                ) : (
                    tweets?.map((tweet) => (
                        <Tweet key={tweet._id} tweet={tweet} />
                    ))
                )}
            </div>
        </div>
    )
}

export default Feed