import {useEffect} from "react";

const POPUP_SOURCE = import.meta.env.VITE_OAUTH_POPUP_SOURCE

export function Callback() {

    useEffect(() => {
        const url = new URL(window.location.href);
        console.log(url)
        const code = url.searchParams.get("code");
        if (code && window.opener) { //windows opener - is main tab
            window.opener.postMessage({source: POPUP_SOURCE, code}, window.location.origin)//posting message to main tab
        }
        window.close()
    }, [])
    return (
        <div>
            Success!!
            you will be redirect after ..{3}
        </div>
    )
}

