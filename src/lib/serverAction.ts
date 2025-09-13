"use server";
import { Post } from "../../models/postmodel";
import { Iuser } from "../../models/usermodel";
import { v2 as cloudinary } from "cloudinary";
import { dbConnect } from "./db";
import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { Comment } from "../../models/comment.model";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function createPostServer(
  inputText: string,
  selectedFile: string
) {
  await dbConnect();
  const user = await currentUser();
  console.log("This is CurrentUser", user);
  if (!user) throw new Error("user not Authnticte");
  if (!inputText) throw new Error("Text Filed is required");

  const image = selectedFile;

  const userDataBase: Iuser = {
    firstName: user.firstName || "Your",
    lastName: user.lastName || "name",
    userId: user.id,
    profilePhoto: user.imageUrl,
  };

  try {
    let uploadResponse;

    if (image) {
      uploadResponse = await cloudinary.uploader.upload(image);
      await Post.create({
        description: inputText,
        user: userDataBase,
        imageUrl: uploadResponse?.secure_url,
      });
    } else {
      await Post.create({
        description: inputText,
        user: userDataBase,
      });
    }

    revalidatePath("/");
  } catch (error) {
    console.log(error);
  }
}

export async function getAllPosts() {
  await dbConnect();
  try {
    const posts = await Post.find().sort({ createdAt: -1 }).populate({path:"comments",options:{sort:{createdAt:-1}}});
    if(!posts) return []
    return  JSON.parse(JSON.stringify(posts));
  } catch (error) {
    console.log(error);
  }
}

export async function Delete(postId: string) {
  await dbConnect();

  const user = await currentUser();
  console.log("thisis mahaa mahaa user",user);
  if (!user) throw new Error("User not authenticated");

  const post = await Post.findById(postId);
  if (!post) throw new Error("Post not found");

  // Owner check (fix)
  if (post.user.userId !== user.id) {
    throw new Error("You are not owner of this post");
  }

  try {
    await Post.deleteOne({ _id: postId });
    revalidatePath("/"); // home refresh
  } catch (error: any) {
    throw new Error("Error deleting post: " + error.message);
  }
}



export async function CreateCommentAction(postId: string, formdata: FormData) {
  try {
    await dbConnect();

    const user = await currentUser();
    if (!user) throw new Error("User not found");

    const inputText = formdata.get("inputText")?.toString().trim();
    if (!inputText) throw new Error("Field is required");
    if (!postId) throw new Error("Post Id required");

    const userDataBase: Iuser = {
      firstName: user.firstName || "Your",
      lastName: user.lastName || "name",
      userId: user.id,
      profilePhoto: user.imageUrl,
    };

    const post = await Post.findById(postId);
    if (!post) throw new Error("Post not found");

    const comment = await Comment.create({
      textMessage: inputText,
      user: userDataBase,
    });

    post.comments.push(comment._id); // ✅ model ki jagah post instance
    await post.save();

    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("CreateCommentAction Error:", error);
    throw error;
  }
}
