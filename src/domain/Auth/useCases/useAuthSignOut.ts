import { useMutation } from "@tanstack/react-query";
import { authService } from "../authService";
import { useAuthCredentials } from "../../../services/authCredentials/useAuthCredentials";
import { useSearchHistoryService } from "../../../services/searchHistory/useSearchHistoryStore";

export function useAuthSignOut() {
  const {removeCredentials} = useAuthCredentials()
  const {clearUserList} = useSearchHistoryService()
  const mutation = useMutation<string, unknown, void>({
    mutationFn: authService.signOut,
    retry: false,
    onSettled:() => {
      removeCredentials();
      clearUserList() // removendo o historico de pesquisa quando o usuario fizer o logout
      
    }
    
  });

  return {
    isLoading: mutation.isPending,
    signOut: () => mutation.mutate(),
  };
}