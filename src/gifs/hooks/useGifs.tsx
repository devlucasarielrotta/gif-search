import { useRef, useState } from "react";
import { getGifsByQuery } from "../actions/get-gifs-by-query.action";
import type { Gif } from "../interfaces/gif.interface";

// const gifsCache: Record<string,Gif[]> = {}

export const useGifs = () => {

    const [previousTerms, setPreviousTerms] = useState<string[]>([])
    const [gifs, setGifs] = useState<Gif[]>([]);

    const gifsCache = useRef<Record<string, Gif[]>>({});
    const handleTermClicked = async (term: string) => {

        if (gifsCache.current[term]) {
            setGifs(gifsCache.current[term]);
            return;
        }
        const gifs = await getGifsByQuery(term);
        setGifs(gifs);
        gifsCache.current[term] = gifs;
    }

    const handleSearch = async (query: string) => {
        if (previousTerms.includes(query) || query.length === 0) return;
        setPreviousTerms([query, ...previousTerms.slice(0, 8)]);
        const gifsResponse = await getGifsByQuery(query);
        setGifs(gifsResponse);

        gifsCache.current[query] = gifsResponse;
    }
    return {
        gifs,



        previousTerms,
        handleSearch,
        handleTermClicked,
    }

}
