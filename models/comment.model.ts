import mongoose ,{Document, Model} from "mongoose";
import { Iuser } from "./usermodel";
export interface Icomment {
    textMessage :string,
    user :Iuser
}

export interface IcommentDocument extends Icomment , Document{
     createdAt: Date;
  updatedAt: Date;


}


const commentSchema =  new mongoose.Schema<IcommentDocument>({
    textMessage:{
        type:String,
        required:true
    },
      user: {
      userId: {
        type: String,
        required: true,
      },
      profilePhoto: {
        type: String,
        required: true,
      },
      firstName: {
        type: String,
        required: true,
      },

      lastName: {
        type: String,
        required: true,
      },
    },
 },{timestamps:true})


 export const Comment :Model<IcommentDocument> =  mongoose.models.Comment || mongoose.model("Comment",commentSchema)
