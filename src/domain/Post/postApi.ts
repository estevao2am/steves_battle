import { ImageForUpload } from 'src/services/multimedia/multimediaType';
import { api } from '../../api/apiConfig';
import {PageAPI, pageParams} from '../../api/apiTypes';
import {PostAPI} from './postTypes';

async function getList(params?:pageParams): Promise<PageAPI<PostAPI>> {
 // await new Promise(resolve => setTimeout(()=> resolve(''),2000))
const response = await api.get<PageAPI<PostAPI>>('user/post',{
  params
})
return response.data

}

async function createPost(text: string, imageCover: ImageForUpload):Promise<PostAPI> {
    const form = new FormData()
    form.append('text', text)
    form.append('imageCover', imageCover)

    const response = await api.postForm<PostAPI>('user/post',form)
    return response.data
}

export const postApi = {
  getList,
  createPost
};
