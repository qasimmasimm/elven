import Hero from "../components/landing/hero";
import CatThumbnail from "../components/landing/categorythumbnails";
import Wardrobesection from "../components/landing/wardrobesection";
import Featured from "../components/landing/featured";

export default function Home(){
    return (
        <>
        <Hero/>
        <CatThumbnail/>        
        <Wardrobesection/>
        <Featured/>
        </>
    )
}