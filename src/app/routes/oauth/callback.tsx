import { createFileRoute } from '@tanstack/react-router'
import {Callback} from "../../../pages/auth/oauth-callback-page.tsx";

export const Route = createFileRoute('/oauth/callback')({
  component: Callback,
})

