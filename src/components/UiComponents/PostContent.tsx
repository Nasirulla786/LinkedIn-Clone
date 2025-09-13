import React from 'react'
import { IpostDocument } from '../../../models/postmodel'
import Image from 'next/image'

const PostContent = ({ post }: { post: IpostDocument }) => {
  return (
    <div className="text-sm text-gray-800">
      {post.description && (
        <p className="mb-3 whitespace-pre-wrap">{post.description}</p>
      )}

      {post.imageUrl && (
        <div className="rounded-lg overflow-hidden border border-gray-200">
          <Image
            src={post.imageUrl}
            width={400}
            height={200}
            alt="Post Image"
            className="w-full object-cover"
          />
        </div>
      )}
    </div>
  )
}

export default PostContent
