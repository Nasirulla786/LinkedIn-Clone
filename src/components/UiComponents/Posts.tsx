import React from 'react'
import SinglePost from './SinglePost'
import { IpostDocument } from '../../../models/postmodel'

const Posts = ({posts} :{posts:IpostDocument[]}) => {
  return (
    <div>


      {posts
      .map((value)=>{
        return(
          //@ts-ignore
          <div key={value._id}>
            <SinglePost post={value}/>

          </div>
        )
      })}
    </div>
  )
}

export default Posts
