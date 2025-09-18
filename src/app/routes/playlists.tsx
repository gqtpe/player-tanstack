import { createFileRoute } from '@tanstack/react-router'
import {Playlists} from "../../pages/playlists-page.tsx";

export const Route = createFileRoute('/playlists')({
  component: Playlists,
})

