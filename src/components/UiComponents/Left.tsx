import Image from 'next/image';
import React from 'react';
import banner from '../../../public/images/OIP.webp';
import ProfileImage from './ProfileImage';
import { Post } from '../../../models/postmodel';

const Left = async ({ user }: { user: any }) => {

  const posts = await Post.find();
  return (
    <div className="hidden md:block w-full  md:w-[25%] h-fit border border-gray-300 bg-white rounded-md overflow-hidden shadow-sm">
      {/* Banner */}
      <div className="w-full h-20 relative">
        <Image
          src={banner}
          alt="Banner"
          layout="fill"
          objectFit="cover"
          className="rounded-t-md"
        />
      </div>

      {/* Profile Image */}
      <div className="flex justify-center relative -mt-8">
        <ProfileImage src={user?.imageUrl || banner} />
      </div>

      {/* User Info */}
      <div className="flex flex-col items-center mt-2 px-4 pb-4 border-b border-gray-200">
        <h1 className="font-semibold text-center">{`${user?.firstName || ''} ${user?.lastName || ''}`}</h1>
        <p className="text-sm font-medium text-gray-500 text-center">
          {user?.username ? `@${user.username}` : user?.firstName && `@${user.firstName.toLowerCase()}`}
        </p>
      </div>

      {/* Stats */}
      <div className="text-xs py-2 px-4">
        <div className="flex justify-between py-2">
          <p>Post Impressions</p>
          <p className="text-blue-700 font-bold">88</p>
        </div>
        <div className="flex justify-between py-2">
          <p>Posts</p>
          <p className="text-blue-700 font-bold">{posts.length}</p>
        </div>
      </div>
    </div>
  );
};

export default Left;
