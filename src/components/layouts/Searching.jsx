// import React, { useEffect, useState } from 'react'
// import { useDebounce } from '../../hooks/useDebounce'
// import searchIcon from '../../assets/search.png'
// const Searching = ({setSearching}) => {
//     const [search, setSearch] = useState("")
//     const debounceSearch = useDebounce(search, 500);
//     useEffect(() => {
//         if (!debounceSearch) return;
//         setSearching(debounceSearch)
//     }, [debounceSearch,setSearching])
//     return (
//         <div className="flex items-center w-full h-10 min-w-0 gap-2 px-4 bg-gray-100 border-2 rounded-lg border-black/20 focus-within:border-black/40">
//             <img className="w-5 h-5 shrink-0" src={searchIcon} alt="" />
//             <input
//                 type="text"
//                 value={search}
//                 onChange={(e) => { setSearch(e.target.value)   }}
//                 placeholder="Search"
//                 className="w-full min-w-0 h-7 bg-transparent border-none outline-none appearance-none text-black/80 placeholder:text-black/40 pb-0.5"
//             />
//         </div>

//     )
// }

// export default Searching

import React, { useEffect, useState } from 'react'
import { useDebounce } from '../../hooks/useDebounce'
import searchIcon from '../../assets/search.png'

const Searching = ({ setSearching }) => {
    const [search, setSearch] = useState("")
    const debounceSearch = useDebounce(search, 500)

    useEffect(() => {
        setSearching(debounceSearch)
    }, [debounceSearch, setSearching])

    return (
        <div className="flex items-center w-full h-10 min-w-0 gap-2 px-4 bg-gray-100 border-2 rounded-lg border-black/20">
            <img className="w-5 h-5 shrink-0" src={searchIcon} alt="" />

            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search"
                className="w-full min-w-0 bg-transparent border-none outline-none h-7"
            />
        </div>
    )
}

export default Searching
