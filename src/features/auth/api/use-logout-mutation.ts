import {useMutation, useQueryClient} from "@tanstack/react-query";
import client from "../../../shared/api/client.ts";
import {tokenManager} from "../../../utils/tokenManager.ts";

export const useLogoutMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async () => {
            const refreshToken = tokenManager.getToken('refresh')
            if (refreshToken) {
                const response = await client.POST('/auth/logout', {
                    body: {
                        refreshToken: refreshToken
                    }
                })
                return response.data
            } else {
                throw new Error("RefreshToken not found")
            }

        },
        onSuccess: () => {
            tokenManager.eraseTokens();
            //resetting query bc on bad invalidate case it will save old state
            queryClient.resetQueries({queryKey: ['auth-me']})
        }
    })
}