import { dbConnect } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { Post } from "../../../../../models/postmodel";

export async function GET(
  req: NextRequest,
  { params }: { params: { postId: string } }
) {
  try {
    await dbConnect();
    const post = await Post.findById({ _id: params.postId });
    if (!post) return NextResponse.json({ error: "Post Not found" });


    const comment = await Post.findById(params.postId).populate({
        path:'comments',
        options:{sort:{createdAt:-1}},
    })

    return NextResponse.json(comment)
  } catch (error) {
      console.log(error,"Error Ocuured");
  }
}
