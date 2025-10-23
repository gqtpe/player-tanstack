import {Link} from "@tanstack/react-router";
import type {FC, ReactNode} from "react";

type Props = {
    renderAccountBar: ReactNode
}
export const Header: FC<Props> = ({renderAccountBar}) => {
    return <header className="p-2 flex gap-2 space-between">
        <div>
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
        {renderAccountBar && <div>{renderAccountBar}</div>}
    </header>
}