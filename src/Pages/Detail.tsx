import { useEffect, useState } from "react";
import type { Rocket } from "./Home.tsx";
import { useParams } from "react-router";

function Detail (){
    const {id}=useParams();
    const[loading,setLoading]=useState(true);
    const [rocket,setRocket]=useState<Rocket | null>(null);
    useEffect(()=>{
        fetch(`https://api.spacexdata.com/v4/rockets/${id}`)
            .then(res => res.json())
            .then((data:Rocket)=>{
                setRocket(data);
                setLoading(false);
            })
    },[])

    if(loading){
        return <div>Loading...</div>;
    }
    if(!rocket){
        return <div>Not Found</div>;
    }
    return<>

    </>
}

export default Detail;