import mongoose, { Document, Model } from "mongoose";
import { Iuser } from "./usermodel";
import { Icomment } from "./comment.model";

export interface Ipost {
  description: string;
  user: Iuser;
  imageUrl?: string;
  likes?: string[];
  comments: Icomment[];
}

export interface IpostDocument extends Ipost, Document {
  createdAt: Date;
  updatedAt: Date;
}

const postSchema = new mongoose.Schema<IpostDocument>(
  {
    description: {
      type: String,
      required: true,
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

    likes: {
      type: [String],
    },
    comments: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment",
    },],

    imageUrl:{
      type: String,
      default:""

    }


  },
  { timestamps: true }
);

export const Post: Model<IpostDocument> =
  mongoose.models?.Post || mongoose.model<IpostDocument>("Post", postSchema);
