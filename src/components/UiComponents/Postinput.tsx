'use client'
import React, { useState } from 'react'
import ProfileImage from './ProfileImage'
import { Input } from '../ui/input'
import { PostDialog } from './PostDialog'
import logo from "../../../public/images/linklogo.png"

const Postinput = ({user}:{user:any}) => {


  const [open, setOpen] = useState<boolean>(false)
  const handleClick = ()=>{
    setOpen(true)

  }
  return (
    <div className='flex  items-center gap-5 bg-white h-28 rounded p-3'>


      <ProfileImage src={user?user.imageUrl:logo}/>

      <Input onClick={handleClick} type='text' placeholder='Start a post ' className='rounded-2xl hover:bg-gray-100 cursor-pointer h-16 '/>

      <PostDialog  open={open} setOpen= {setOpen} src={user?user.imageUrl:logo} user={user}
      />



    </div>
  )
}

export default Postinput
