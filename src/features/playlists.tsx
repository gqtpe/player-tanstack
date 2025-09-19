import {useQuery} from "@tanstack/react-query";
import client from "../shared/api/client.ts";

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