import {Outlet} from "@tanstack/react-router";
import {Header} from "../../shared/ui/header/header.tsx";
import './root-layout.css';
import {AccountBar} from "../../features/auth/ui/account-bar/account-bar.tsx";

const RootLayout = () => (
    <>
        <Header renderAccountBar={<AccountBar/>}/>
        <hr/>
        <Outlet/>
    </>
)
export default RootLayout;
