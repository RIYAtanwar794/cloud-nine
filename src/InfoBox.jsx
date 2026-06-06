import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import "./InfoBox.css" ;
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';

function InfoBox({info}){

    const INIT_URL ="https://images.unsplash.com/photo-1722858344552-7acf888a7046?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGR1c3R5fGVufDB8fDB8fHww";
    const HOT_URL = "https://images.unsplash.com/photo-1524594081293-190a2fe0baae?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const COLD_URL = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const RAIN_URL ="https://images.unsplash.com/photo-1496034663057-6245f11be793?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" ;


     return(
        <div className="InfoBox">
            <div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>
               <CardMedia
                  sx={{ height: 140 }}
                  image={info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL}
                  title="green iguana"
               />
              <CardContent>
                  <Typography gutterBottom variant="h5" component="div">
                      {info.city} &nbsp;
                      {info.humidity > 80 ? <ThunderstormIcon /> : info.temp > 15 ? <SunnyIcon/> : <AcUnitIcon/>}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary'}} component={"span"}>
                     <div>Temperatue = {info.temp}&deg;C</div>
                     <div>Humidity = {info.humidity}</div>
                     <div>Min Temperature = {info.tempMin}&deg;C</div>
                     <div>Max Temperature = {info.tempMax}&deg;C</div>
                     <div>The Weather can be described as <i>{info.weather}</i></div>
                     <div> Weather feels like {info.feelsLike}&deg;C</div>
                 </Typography>
             </CardContent>
         </Card>
         </div>
      </div>
    );
}

export default InfoBox;