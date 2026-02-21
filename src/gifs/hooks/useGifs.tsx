import { useRef, useState } from "react";
import { getGifsByQuery } from "../actions/get-gifs-by-query.action";
import type { Gif } from "../interfaces/gif.interface";

// const gifCache: Record<string, Gif[]> = {}

export const useGifs = () => {

    const [previousTerm, setPreviousTerm] = useState<string[]>([]);
    const [gifs, setGifs] = useState<Gif[]>([]);

    const gifsCache = useRef<Record<string, Gif[]>>({});

    const handleTermClicked = async(term:string) => {

        if (gifsCache.current[term]){
            setGifs(gifsCache.current[term]);
            return
        }
        const gifs = await getGifsByQuery(term);
        setGifs(gifs)  
    };

    const handleSearch = async(query: string) => {
        const termQuery = query.trim().toLowerCase();

        if(termQuery.length === 0) return
            
        if( previousTerm.includes(termQuery)) return;
        setPreviousTerm(prevTerms => [termQuery, ...prevTerms].splice(0,8));
        const gifs = await getGifsByQuery(query);
        setGifs(gifs)  
        
        gifsCache.current[query] = gifs           
    }
  return {
        gifs,
        previousTerm,
        handleTermClicked,
        handleSearch
  }
}
