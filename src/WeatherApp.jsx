import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";
import "./WeatherApp.css" ;

function WeatherApp(){

    const [weatherInfo , setWeatherInfo] = useState(null);

    let updateInfo = (newInfo) =>{
        setWeatherInfo(newInfo);
    };


    return(
        <div style={{textAlign : "center"}} className="WeatherApp">
            <h2>Cloud Nine</h2>
             <SearchBox  updateInfo={updateInfo}/>
             {
               weatherInfo ? ( <InfoBox info={weatherInfo} />) : 
               (<h3 style={{ color: "black" }}> Search for a city to view weather information</h3>)
             }
        </div>
    );
}

export default WeatherApp ;