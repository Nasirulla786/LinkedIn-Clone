import { Avatar, AvatarImage } from '@radix-ui/react-avatar'
import React from 'react'

const ProfileImage = ({ src }: { src: string }) => {
    return (
        <div>

            <Avatar >
                <AvatarImage src={src} alt='@shadcn' className='w-[50px] rounded-full' />


            </Avatar>
        </div>
    )
}

export default ProfileImage
