import { useEffect, useState } from "react";

interface Props{
    placeholder?: string;
    onQuery: (query: string) => void;
}

export default function SearchGifBar({placeholder = 'Buscar',onQuery}: Props) {
   const [query, setQuery] = useState('');

   useEffect(() => {

   const timeoutID = setTimeout(() => {
        onQuery(query);
    },700)
    // onQuery(query);

    return(() => {
        clearTimeout(timeoutID);
    })
   },[query, onQuery]);


   const handleSearch = () => {
        if(query.trim() === '') return;
        
        onQuery(query.trim().toLowerCase());
        setQuery('');
   }

   const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if(event.key === 'Enter'){  
            handleSearch();
            
        }

        return;
    }


  return (
    <div className="search-container">
        <input type="text" 
            placeholder={placeholder} 
            value={query} onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            name="" id="" />
        <button onClick={handleSearch} >Buscar</button>
    </div>
  )
}
