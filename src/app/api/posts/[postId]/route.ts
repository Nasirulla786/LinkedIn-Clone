import { dbConnect } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { Post } from "../../../../../models/postmodel";
// import { Post } from "../../../../models/postmodel";

export async function GET(req:NextRequest,{params}:{params:{postId:string}}){
    try {


        await dbConnect();
        const post = await Post.findById({_id:params.postId});
        if(!post) return NextResponse.json({error:"Post Not found"});

        return NextResponse.json(post.likes)

    } catch (error :any) {
        console.log(error,"Error Ocuured");

    }
}



export async function POST(req:NextRequest,{params}:{params:{postId:string}}){
    try {
        await dbConnect();
        const{ userId} = await req.json();
        const post = await Post.findById(params.postId);
         if(!post) return NextResponse.json({error:"Post Not found"});


         await Post.updateOne({ _id: params.postId },{$addToSet:{likes:userId}});
         return NextResponse.json({message:"Post Like successfully"});

    } catch (error :any) {
          console.log(error,"Error Ocuured");

    }
}

