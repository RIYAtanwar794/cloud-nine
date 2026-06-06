import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";
import "./WeatherApp.css" ;

function WeatherApp(){

    const [weatherInfo , setWeatherInfo] = useState({
        city : "Delhi" ,
        feelsLike : 24.4 ,
        temp: 25.05 ,
        tempMin : 25.05 ,
        tempMax : 25.05 ,
        humidity : 47 ,
        weather : "haze" ,
    });

    let updateInfo = (newInfo) =>{
        setWeatherInfo(newInfo);
    };


    return(
        <div style={{textAlign : "center"}} className="WeatherApp">
            <h2>Cloud Nine</h2>
             <SearchBox  updateInfo={updateInfo}/>
             <InfoBox info={weatherInfo}/>
        </div>
    );
}

export default WeatherApp ;