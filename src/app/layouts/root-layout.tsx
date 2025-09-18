import {Link, Outlet} from "@tanstack/react-router";

const RootLayout = () => (
    <>
        <div className="p-2 flex gap-2">
            <Link to="/" className="[&.active]:font-bold">
                Home
            </Link>{' '}
            <Link to="/about" className="[&.active]:font-bold">
                About
            </Link>
            <Link to="/playlists" className="[&.active]:font-bold">
                Playlists
            </Link>
            <Link to="/my-playlists" className="[&.active]:font-bold">
                My Playlists
            </Link>
            <Link to="/oauth/callback" className="[&.active]:font-bold">
                Callback
            </Link>
        </div>
        <hr />
        <Outlet />
    </>
)
export default RootLayout;
