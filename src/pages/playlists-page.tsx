import {useQuery} from "@tanstack/react-query";
import client from "../shared/api/client.ts";

// const BASE_API = import.meta.env.API_URL
// const key = import.meta.env.MUSIC_PLAYER_API_KEY

export function Playlists() {
    // useEffect(() => {
    const {data} = useQuery({
        queryKey: ['playlists'],
        staleTime: Infinity,
        queryFn: () => client.GET('/playlists')
    })
    return <div>
        {data?.data?.data.map(i => <ul key={i.id}>{i.attributes.title}</ul>)}
    </div>
}
