import mongoose ,{Document, Model} from "mongoose";

export interface Iuser{
    firstName :string,
    lastName :string,
    userId :string,
    profilePhoto? :string,
    bio? :string
}


export interface IuserDocument extends Iuser , Document{
    createdAt :Date,
    updatedAt :Date,
}

const userSchema = new mongoose.Schema<IuserDocument>(
  {
    firstName: {
      type: String,
      required: true,
    },

    lastName: {
      type: String,
      required: true,
    },

    userId: {
      type: String,
      required: true,
    },

    profilePhoto: {
      type: String,
      default: "",
    },
    bio: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);


export const user :Model<IuserDocument>  = mongoose.models?.User ||  mongoose.model<IuserDocument>("User" ,userSchema)
