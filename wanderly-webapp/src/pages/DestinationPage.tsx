import { useParams } from "react-router-dom"
import NavBar from "../components/Navbar.tsx"
import { getCities } from "@/dataAccess/getCities.tsx"
import { useState } from "react"
import { City } from "@/types/city.ts"

const DestinationPage = () => {
    const {cityName} = useParams()
    const [city, setCity] = useState<City | null>(null)

    getCities(`{
          cities (name:"${cityName}"){
            name
            latitude
            longitude
            inhabitants
            description
            image
            country{name}
            continent{name}}
        }`).then(fetchedcities => {console.log(fetchedcities); setCity(fetchedcities[0])}) 
    
    //Navn på toppen, bilde, description
    return (
        <article className="min-h-screen bg-accent2 ">
            <NavBar></NavBar>
            <p className="font-outfit font-bold text-white text-2xl mx-10 mb-5">{cityName}</p>
            <img src={city?.image} alt={cityName} className="w-screen cover-object"></img>
            <section className="mx-10 my-5">
            <p className="text-xl  font-outfit font-bold text-white">Facts:</p> 
            <p className="text-lg font-outfit text-white">  Latitude: {city?.latitude} <br/> Longitude: {city?.longitude} <br/> Inhabitants:{city?.innhabitants}</p> 
            <p className="text-xl font-outfit font-bold text-white "><br/> About {cityName}:</p>
            <p className="text-lg font-outfit text-white">{city?.description}</p> 
            </section>
        </article>
    )
}

export default DestinationPage