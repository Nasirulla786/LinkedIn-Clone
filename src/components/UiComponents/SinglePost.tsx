'use client'

import React from 'react'
import ProfileImage from './ProfileImage'
import { useUser } from '@clerk/nextjs'
import { Button } from '../ui/button'
import { Trash2 } from 'lucide-react'
import { Badge } from '../ui/badge'
import PostContent from './PostContent'
import SocialOption from './SocialOption'
import { IpostDocument } from '../../../models/postmodel'
import { formatDistanceToNow } from 'date-fns'
import { Delete } from '@/lib/serverAction'

const SinglePost = ({ post }: { post: IpostDocument }) => {

  // console.log(post._id);
  const { user } = useUser()
  const fullname = `${post.user.firstName} ${post.user.lastName}`
  const isOwner = user?.id === post.user.userId
  // console.log("thisis owner",isOwner);

  const handleDelete = async (postId: string) => {

    if (!isOwner) return
    try {
      // console.log("Deleting post:", postId)
      await Delete(postId)

      // TODO: trigger a refresh or remove from state
      // Example (if using nextjs router): router.refresh()
      // Example (if using state): setPosts(prev => prev.filter(p => p._id !== postId))
    } catch (err) {
      console.error("Failed to delete post:", err)
    }
  }

  return (
    <div className="bg-white my-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start gap-3 p-4">
        <ProfileImage src={post.user.profilePhoto || '/default-profile.png'} />

        <div className="flex flex-col w-full">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-sm font-semibold text-gray-900 flex items-center">
                {fullname}
                {isOwner && (
                  <Badge variant="secondary" className="ml-2">You</Badge>
                )}
              </h1>
              <p className="text-xs text-gray-500">@{fullname.toLowerCase().slice(0, 15)}</p>
              <p className="text-xs text-gray-400">
                {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
              </p>
            </div>

            {isOwner && (
              <Button
                onClick={() => handleDelete(post._id)}
                className="rounded-full"
                size="icon"
                variant="ghost"
              >
                <Trash2 size={16} />
              </Button>
            )}
          </div>

          <div className="mt-2">
            <PostContent post={post} />
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 px-4 py-2">
        <SocialOption post={post} />
      </div>
    </div>
  )
}

export default SinglePost
