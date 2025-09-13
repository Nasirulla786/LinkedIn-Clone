import SinglePost from "@/components/UiComponents/SinglePost";
import { IpostDocument, Post } from "../../../models/postmodel";

export default async function Page({searchParams}:{searchParams:any}){
    const params = searchParams.query;
    const posts  = await Post.find();

    const searchPost = posts.filter((value)=>value.description.toLowerCase().includes(params.toLowerCase()))




    return(
        <div>
           {
            searchPost.map((value)=>{
                return(
                    <div>
                        <SinglePost key={value._id} post={JSON.parse(JSON.stringify(value))} />
                    </div>
                )
            })
           }
        </div>
    )
}
