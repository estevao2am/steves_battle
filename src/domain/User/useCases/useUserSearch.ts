import { UsePaginatedList } from "../../../infra/hooks/usePaginatedList"
import { QueryKeys } from "../../../infra/infraTypes"
import { userService } from "../userService"


export function useUserSearch(search:string){
    return UsePaginatedList([QueryKeys.UserList, search],
        () =>  userService.searchUser(search),
        {
            enabled:search.length > 0,
            staleTime:30000,
        }

    )
}