import {useState,useEffect} from "react";

const useWindowSize = () =>{
    const [windowSize,setWindowSize] =useState({
        width:undefined,
        height:undefined       
    });

useEffect(()=>{
    const handleReszie =() =>{
        setWindowSize({
            width: window.innerWidth,
            height: window.innerHeight

        });
    }
    handleReszie();

    window.addEventListener("resize",handleReszie);

    return()=> window.removeEventListener("resize",handleReszie);
},[])

return windowSize;

}

export default useWindowSize