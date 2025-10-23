import {useLogoutMutation} from "../api/use-logout-mutation.ts";

export const LogoutButton = () => {
    //custom hook, /auth/logout
    const mutation = useLogoutMutation();
    const handleClick = () => {
        mutation.mutate()
    }
    return (
        <button onClick={handleClick}>Logout</button>
    );
};
