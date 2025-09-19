import {Outlet} from "@tanstack/react-router";
import {Header} from "../../shared/ui/Header.tsx";

const RootLayout = () => (
    <>
        <Header/>
        <hr/>
        <Outlet/>
    </>
)
export default RootLayout;
