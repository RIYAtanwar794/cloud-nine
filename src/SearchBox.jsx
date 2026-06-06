import "./SearchBox.css" ;
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from "react";

function SearchBox({updateInfo}) {

  let [city , setCity] = useState("");
  let [error , setError] = useState(false);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  let getWeather = async() => {
    try
    {
    let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    let jsonResponse = await response.json();

    let result = {
        city : city ,
        temp : jsonResponse.main.temp,
        tempMin : jsonResponse.main.temp_min ,
        tempMax : jsonResponse.main.temp_max ,
        humidity :  jsonResponse.main.humidity ,
        feelsLike : jsonResponse.main.feels_like ,
        weather :  jsonResponse.weather[0].description ,
    };

    console.log(result);
    return result ;
    } catch(err){
       throw err ;
    }
  };

  let handleChange = (event) =>{
    setCity(event.target.value);
  };

  let handleSubmit = async (event) =>{
    event.preventDefault();
    try{
     setError(false);
    setCity("");
    let newInfo = await getWeather();
    updateInfo(newInfo);
    } catch(err)
    {
      setError(true);
    }
  };

  return (
    <div className='SearchBox'>
       <form onSubmit={handleSubmit}>
           <TextField 
              id="city" 
              label="City Name" 
              variant="outlined" 
              required  
              value={city}
              onChange={handleChange}
            />
           <br/>
           <br/>
           <Button variant="contained" size="medium" type='submit'>
             Search
           </Button>
           {error && <p style={{color : "red"}}>no such place exists in our API</p>} 
       </form>
    </div>
  );
}

export default SearchBox;