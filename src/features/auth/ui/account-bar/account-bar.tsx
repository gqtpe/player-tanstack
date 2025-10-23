import {useMeQuery} from "../../api/use-me-query.ts";
import {LoginButton} from "../login-button.tsx";
import {CurrentUser} from "../current-user/current-user.tsx";

export const AccountBar = () => {
    const {data,isPending} = useMeQuery()
    if(isPending){
        return <div></div>
    }
    return (
        <div>
            {!data && <LoginButton/>}
            {data && <CurrentUser/>}
        </div>
    );
};
