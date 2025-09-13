import React from 'react'
import { IpostDocument } from '../../../models/postmodel'
import { IcommentDocument } from '../../../models/comment.model'
import SingleComment from './SingleComment'

const ShowAllComments = ({post}:{post:IpostDocument}) => {
  return (
    <div>{

        post?.comments?.map((comment:any)=>{
            return(
                <SingleComment key={comment._id} comment={comment} />
            )
        })


        }</div>
  )
}

export default ShowAllComments
