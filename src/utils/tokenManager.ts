type Token = 'refresh'|'access'
type SetTokensPayload = Record<Token, string>
const accessTokenKey = 'player-api-access-token'
const refreshTokenKey = 'player-api-refresh-token'
export const tokenManager = Object.freeze({
    setTokens(tokens: SetTokensPayload) {
        localStorage.setItem(refreshTokenKey, tokens.refresh);
        localStorage.setItem(accessTokenKey, tokens.access);
    },
    getToken(token: Token) {
        const key = token=='access'?accessTokenKey:refreshTokenKey
        const value = localStorage.getItem(key)
        if (!value) {
            console.error('tokenManager: could not find token')
            return
        }
        //ok
        return value
    },
    eraseTokens(){
        localStorage.removeItem(refreshTokenKey)
        localStorage.removeItem(accessTokenKey)
    }
})
