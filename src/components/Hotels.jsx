import useFetch from "../useFetch";
import { useState } from "react";

const Hotels = () => {
    const { data, loading, error } = useFetch("https://be-4-1-hw-2-fawn.vercel.app/hotels");
    console.log(data);

    const [ deleteSuccess, setDeleteSuccess ] = useState("");

    const handleDelete = async(hotelId) => {
        try{
            const response = await fetch(`https://be-4-1-hw-2-fawn.vercel.app/hotels/${hotelId}`,
                {
                    method:"DELETE",
                }
            );

            if(!response.ok){
                console.log("Failed to delete hotel");
            }
            const data = await response.json();
            if(data){
                setDeleteSuccess("Hotel deleted successfully");
            }
        }
        catch(error){
            console.log("Failed to delete hotel", error);
        }
    }

    return (
        <>
        <ul>
            {
                data?.map( hotel => (
                    <li key={ hotel._id }>{ hotel.name} <button onClick={ () => handleDelete( hotel._id ) }>Delete</button></li>
                ) )
            }
        </ul>
        <p>{ deleteSuccess }</p>
        </>
    )
}

export default Hotels;