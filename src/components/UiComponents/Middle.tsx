import React from 'react'
import Postinput from './Postinput'
import Posts from './Posts'
import { getAllPosts } from '@/lib/serverAction';

const Middle =  async({ user }: { user: any }) => {
  const userData = JSON.parse(JSON.stringify(user));
  const posts = await getAllPosts();
  return (
    <div className='flex-1 flex-col h-fit p-5'>



      <Postinput user={userData} />
      <Posts posts={posts} />
    </div>
  )
}

export default Middle
