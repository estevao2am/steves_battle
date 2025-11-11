import { User } from "../../domain/User/userTypes"

/**
 * @summary criação do type de historico , 
 * @param addUser => adicionar usuario ao historico recente wquando é pesquisado
 */

export type SearchHistoryService = {
  userList: User[];
  addUser: (user: User) => void;
  removeUser: (userId: User['id']) => void;
  clearUserList: () => void;
};