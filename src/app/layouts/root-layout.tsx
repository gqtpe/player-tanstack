import {Outlet} from "@tanstack/react-router";
import {Header} from "../../shared/ui/header/header.tsx";

const RootLayout = () => (
    <>
        <Header/>
        <hr/>
        <Outlet/>
    </>
)
export default RootLayout;
