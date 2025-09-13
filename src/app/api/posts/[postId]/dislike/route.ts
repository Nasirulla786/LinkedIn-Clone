import { dbConnect } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { Post } from "../../../../../../models/postmodel";
// import { Post } from "../../../../../models/postmodel";

export async function POST(req:NextRequest,{params}:{params:{postId:string}}){
    try {
        await dbConnect();
        const {userId} = await req.json();
        const post = await Post.findById({_id:params.postId});
         if(!post) return NextResponse.json({error:"Post Not found"});


         await Post.updateOne({ _id: params.postId },{$pull:{likes:userId}});
         return NextResponse.json({message:"Post DisLike successfully"});

    } catch (error :any) {
          console.log(error,"Error Ocuured");

    }
}
