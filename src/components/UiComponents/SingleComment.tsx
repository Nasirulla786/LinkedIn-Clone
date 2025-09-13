import React from 'react'
import ProfileImage from './ProfileImage'

const SingleComment = ({comment}:{comment:any}) => {
  return (
    <div className='flex gap-2 my-4'>
        <div className='mt-2'>
            <ProfileImage src={comment?.user?.ProfilePhoto!}/>

        </div>

        <div className='flex flex-1 justify-between p-3 bg-[#F2F2F2]'>
            <div>
                <h1 className='text-sm font-medium'>{`${comment.user.firstName} ${comment.user.lastName}`} </h1>
                <p className='text-xm text-gray-500'>@{comment.user.firstName}</p>
                <p className='my-2'>{comment.textMessage}</p>
            </div>

            <div>
                <p className='text-xs text-gray-500'>
                    1hr
                </p>
            </div>

        </div>



    </div>
  )
}

export default SingleComment
