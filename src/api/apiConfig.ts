import axios from 'axios'
import { authService } from '../domain/Auth/authService'
import { AuthCredentials } from '../domain/Auth/authTypes'

export const api = axios.create({
    baseURL: 'http://172.20.10.2:3333/',
    // baseURL: 'http://localhost:3333/',
})

type InterceptorProps = {
    authCredentials: AuthCredentials | null
    saveCredentials: (ac: AuthCredentials) => Promise<void>
    removeCredentials: () => Promise<void>
}

// Refresh token
// Interceptando as requisições para verificar o token de autenticação
// e, se necessário, atualizando-o com o refresh token.
// Se o token de autenticação estiver expirado, ele tenta obter um novo token
// usando o refresh token. Se não houver refresh token ou se a requisição
// já tiver sido enviada, ele remove as credenciais e rejeita a requisição.
// Se a requisição for bem-sucedida, ela continua normalmente.

export function registerInterceptor({
    authCredentials,
    removeCredentials,
    saveCredentials,
}: InterceptorProps) {
    const interceptor = api.interceptors.response.use(
        (response) => response,
        async (responseError) => {
            const failedRequest = responseError.config
            const hasNotRefreshToken = !authCredentials?.refreshToken
            const isRefreshTokenRequest =
                authService.isRefreshTokenRequest(failedRequest)

            if (responseError.response.status === 401) {
                if (
                    hasNotRefreshToken ||
                    isRefreshTokenRequest ||
                    failedRequest.sent
                ) {
                    removeCredentials()
                    return Promise.reject(responseError)
                }

                failedRequest.sent = true

                const newAuthCredentials =
                    await authService.authenticateByRefreshToken(
                        authCredentials?.refreshToken
                    )
                saveCredentials(newAuthCredentials)

                failedRequest.headers.Authorization = `Bearer ${newAuthCredentials.token}`

                return api(failedRequest)
            }

            return Promise.reject(responseError)
        }
    )

    // remove listener when component unmount
    return () => api.interceptors.response.eject(interceptor)
}
