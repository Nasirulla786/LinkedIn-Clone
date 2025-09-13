'use client'
import React from 'react'
import ProfileImage from './ProfileImage'
import { useUser } from '@clerk/nextjs'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { CreateCommentAction } from '@/lib/serverAction'

const CommentInput = ({postId}:{postId:string}) => {
    const {user} = useUser();


    const CommentHandler = async (formdata :FormData)=>{
        try {

            if(!user) throw new Error("User Not authenticatedd")
                await CreateCommentAction(postId,formdata);
        } catch (error) {
            console.log(error)
            throw new Error("Error Occured")


        }

    }




  return (
    <div>


        <form action={(formdata)=>CommentHandler(formdata)}>


            <div className='flex items-center gap-2'>
                <ProfileImage  src={user?.imageUrl!}/>
                <Input
                type='text'
                name='inputText'
                placeholder='Add a comment'
                className='rounded-full'
                />
                <Button type='submit' variant={'outline'}>Add</Button>

            </div>
        </form>



    </div>
  )
}

export default CommentInput
