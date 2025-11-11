import { Page } from "src/types/Pages";
import { api } from "../../api/apiConfig";
import { UserAPI } from "./userTypes";
import { PageAPI } from "src/api/apiTypes";

const PATH = 'users'

async function getById(userId:string):Promise<UserAPI>{
    const response = await api.get<UserAPI>(`${PATH}/${userId}`)
    return response.data
}

// search

async function getList(search:string): Promise<PageAPI<UserAPI>>{
    const response = await api.get<PageAPI<UserAPI>>(`${PATH}`,{
        params: {search}
    })
    return response.data
}

export const userApi = {
    getById,
    getList
}