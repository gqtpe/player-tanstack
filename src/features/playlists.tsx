import {useQuery} from "@tanstack/react-query";
import client from "../shared/api/client.ts";
import {Pagination} from "../shared/ui/pagination/pagination.tsx";
import {useState} from "react";

export function Playlists() {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');

    const {data,error,isPending, isFetching,isError} = useQuery({
        queryKey: ['playlists',{page, search}],
        queryFn: async () => {
            const response = await client.GET('/playlists', {
                params: {
                    query: {
                        pageNumber: page,
                        search: search
                    }
                }
            })
            return response.data
        }
        // queryFn: async ({signal}) => {
        //     const response = await fetch('https://jsonplaceholder.typicode.com/todos/'+page,
        //         {signal: signal})
        //     return await response.json();
        // }
    })
    if(isPending) {
        return <div>Loading...</div>
    }
    if(isError){
        return <div style={{color: 'red'}}>Error: {JSON.stringify(error.message)}</div>
    }
    return <div>
        {/*Samurai API*/}
        <input type="text " value={search} placeholder='type for search' onChange={(e)=>setSearch(e.target.value)}/>
        {isFetching && <div>...fetching fresh data</div>}
        {data?.data.map(i => <ul key={i.id}>{i.attributes.title}</ul>)}
        <Pagination current={page} pagesCount={data!.meta.pagesCount} changePageNumber={setPage} isFetching={isFetching}/>

        {/*JSON PlaceHolder*/}
        {/*<div key={data.title}>{data.id}:{data.title}</div>*/}
        {/*<Pagination current={page} pagesCount={200} changePageNumber={setPage} isFetching={isFetching}/>*/}
    </div>
}