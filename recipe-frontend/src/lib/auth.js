
const KEY = 'jwt_token'

export function saveToken(token){
  localStorage.setItem(KEY, token)
}
export function getToken(){
  return localStorage.getItem(KEY)
}
export function logout(){
  localStorage.removeItem(KEY)
}
