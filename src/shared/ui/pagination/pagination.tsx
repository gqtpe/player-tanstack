import {PaginationNav} from "./pagination-nav/pagination-nav.tsx";


type Props = {
    current: number
    pagesCount: number
    changePageNumber: (page: number) =>void
    isFetching: boolean
}

export const Pagination = ({changePageNumber,pagesCount,current,isFetching}:Props)=>{
    return <div>
        <PaginationNav
            onChange={changePageNumber}
            current={current} pagesCount={pagesCount}/>
            {isFetching && "..fetching fresh data"}

    </div>
}

