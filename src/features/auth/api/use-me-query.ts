import {useQuery} from "@tanstack/react-query";
import client from "../../../shared/api/client.ts";

export const useMeQuery = () =>{
    return useQuery({
        queryFn: async () => {
            const clientResponse = await client.GET('/auth/me')
            return clientResponse.data
        },
        retry: false,
        queryKey: ['auth-me']
    });
}