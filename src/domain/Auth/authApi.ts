import { api } from '../../api/apiConfig';
import { UserAPI } from '../User/userTypes';
import {AuthCredentialsAPI, FieldIsAvailableAPI, ForgotPasswordParam, SignUpDataAPI} from './authTypes';
import {AxiosRequestConfig} from 'axios';




const REFRESH_TOKEN_URL = 'auth/refresh-token';

async function signIn(
  email: string,
  password: string,
): Promise<AuthCredentialsAPI> {
  const response = await api.post<AuthCredentialsAPI>('auth/login', {
    email,
    password,
  });
  return response.data;
}

async function signOut(): Promise<string> {
  const response = await api.get<string>('auth/profile/logout');
  return response.data;
}

async function signUp(data: SignUpDataAPI):Promise<UserAPI>{
const response = await api.post<UserAPI>('auth/register',data)
return response.data
}

// validar username se esta disponivel 
async function isUsernameAvailable(params: {
  username:string
}):Promise<FieldIsAvailableAPI>{
  const response = await api.get<FieldIsAvailableAPI>('/auth/validate-username', {
    params,
  });
  return response.data
}

async function isEmailAvailable(params: {
  email:string
}): Promise<FieldIsAvailableAPI> {
  const response = await api.get<FieldIsAvailableAPI>('/auth/validate-email',{
    params
  })

  return response.data;
}

// forgot Password
async function forgotPassword(params:ForgotPasswordParam):Promise<{message:string}>{
  const response = await api.post<{message:string}>('auth/forgot-password',
    params,
  )

  return response.data
}

// Refresh token
async function refreshToken(token:string):Promise<AuthCredentialsAPI>{
  const response = await api.post<AuthCredentialsAPI>(REFRESH_TOKEN_URL, {
    token,
  });

  return response.data;
}

// validacao se a requisicao é de refresh token
function isRefreshTokenRequest(request: AxiosRequestConfig): boolean {
  const url = request.url;
  return url === REFRESH_TOKEN_URL;
}


export const authApi = {
  signIn,
  signOut,
  signUp,
  isEmailAvailable,
  isUsernameAvailable,
  forgotPassword,
  refreshToken,
  isRefreshTokenRequest
}



/**
 * @author Estevao Esteves
 * @description este arquivo é a porta de entrada de backend, ele define as regras 
 * nos endPoint ou seja a camada de serviço ! 
 */

