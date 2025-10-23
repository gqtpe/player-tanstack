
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
           Oauth Callback Page
        </div>
    )
}

