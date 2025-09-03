import GifsList from "./gifs/components/GifsList";
import PreviousSearches from "./gifs/components/PreviousSearches";
import { useGifs } from "./gifs/hooks/useGifs";
import CustomHeader from "./shared/components/CustomHeader";
import SearchGifBar from "./shared/components/SearchGifBar";



export default function GifsApp() {
   const {gifs,previousTerms,handleSearch,handleTermClicked} = useGifs();
  return (
    <>
        
        <CustomHeader title="Buscador de Gifs" description="Descubre y comparte el fig perfecto"/>
        
        <SearchGifBar placeholder="Buscar gifs" onQuery={(query:string) => handleSearch(query)}/>
       
        <PreviousSearches searches={previousTerms} onLabelClicked={handleTermClicked}/>
        <GifsList gifs={gifs}/>
    </>
  )
}
