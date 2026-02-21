import { GifList } from "./gifs/components/GifList"
import { PreviousGifsSearches } from "./gifs/components/PreviousGifsSearches"
import { CustomHeader } from "./shared/components/CustomHeader"
import { CustomSearch } from "./shared/components/CustomSearch"
import { useGifs } from "./gifs/hooks/useGifs"

export const GifsApp = () => {
    
    const {gifs,previousTerm, handleSearch,handleTermClicked} = useGifs()

    return (
    <>
    <CustomHeader title="Gifs Searcher" description="Search the perfect gif"/>
    <CustomSearch 
    placeholder="Gifs"
    onQuery = {handleSearch}
    />
    <PreviousGifsSearches 
    searches={previousTerm} 
    onLabelClicked={handleTermClicked}
    /> 
    <GifList gifs={gifs}/>
    </>
  )
}
