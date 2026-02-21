import { useEffect, useState } from "react"

interface Props {
    placeholder?: string

    onQuery: (query: string) => void
}

export const CustomSearch = ({placeholder = "", onQuery}: Props) => {
  
  const [query, setQuery] = useState("");
  useEffect(() => {
    const timeoutId = setTimeout(() =>{
      onQuery(query)
    }, 1500)

    return () => {
      clearTimeout(timeoutId)
    }
  }, [query,onQuery]);

  const handleSearch = () => {
    
    onQuery(query)
    setQuery("")
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if ((event.key) === "Enter"){
      handleSearch();
    }
  }

  return (
    <div className="search-container">
        <input 
          type="text" 
          placeholder={`Search ${placeholder}`} 
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          />
        <button onClick={handleSearch}>Search</button>
    </div>
  )
}
