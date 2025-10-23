import {useLoginMutation} from "../api/use-login-mutation.ts";
const POPUP_SOURCE = import.meta.env.VITE_OAUTH_POPUP_SOURCE;
const CALLBACK_URL = import.meta.env.VITE_CALLBACK_URL;
const PLAYER_API = import.meta.env.VITE_API_URL;

export const LoginButton = () => {
    //custom hook, /auth/login
    const mutation = useLoginMutation();
    const handleOAuthMessage = (e: MessageEvent) => {
        //removing listener after getting message from popup
        window.removeEventListener('message', handleOAuthMessage);
        //validating message source
        if (e.data.source !== POPUP_SOURCE) {
            return
        }
        if (e.origin !== document.location.origin) {
            console.error('OAuth Error: invalid origin.');
            return;
        }
        //ok case
        mutation.mutate({code: e.data.code})
    }
    const handleClick = () => {
        //add listener to popup crosstab messages
        window.addEventListener('message', handleOAuthMessage);
        //opening apihub login form
        window.open(`${PLAYER_API}/auth/oauth-redirect?callbackUrl=${CALLBACK_URL}`, 'apihub-oauth2', 'width=500,height=600')
    }
    return (
        <button onClick={handleClick}>Login with API HUB</button>
    );
};
