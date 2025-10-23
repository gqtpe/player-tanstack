import {useMutation, useQueryClient} from "@tanstack/react-query";
import client from "../../../shared/api/client.ts";
import {tokenManager} from "../../../utils/tokenManager.ts";

const CALLBACK_URL = import.meta.env.VITE_CALLBACK_URL
export const useLoginMutation = ()=>{
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({code}: { code: string }) => {
            const response = await client.POST('/auth/login', {
                body: {
                    rememberMe: true,//refresh TIME TO LEAVE
                    code: code,
                    accessTokenTTL: '5m', //access TIME TO LEAVE
                    redirectUri: CALLBACK_URL
                }
            })
            if (response.error) {
                throw new Error(response.error.message)
            }
            return response.data
        },
        onSuccess: (data)=>{
            tokenManager.setTokens({access: data.accessToken, refresh: data.refreshToken})
            //move auth-me query to invalid list
            queryClient.invalidateQueries({queryKey: ['auth-me']})

        }
    })
}