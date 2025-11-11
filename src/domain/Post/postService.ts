import { ImageForUpload } from "src/services/multimedia/multimediaType";
import { apiAdapter } from "../../api/apiAdapter";
import { Page } from "../../types/Pages";
import { postAdapter } from "./postAdapter";
import { postApi } from "./postApi";
import { Post } from "./postTypes";


async function getList(page:number): Promise<Page<Post>> {
    const postPageAPI = await postApi.getList({page,per_page:10})

    
    return apiAdapter.toPageModel(postPageAPI, postAdapter.toPost)
    
    //  return {
    //  data: postPageAPI.data.map(postAdapter.toPost),
    //  meta:apiAdapter.toMetaDataPage(postPageAPI.meta)

    //  }
     
}

async function createPost(text:string , imageCover:ImageForUpload):Promise<Post>{
    const postApiData = await postApi.createPost(text,imageCover)
    return postAdapter.toPost(postApiData)
}

export const postService = {
    getList,
    createPost
}