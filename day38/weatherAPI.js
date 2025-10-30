let weathervideos ={
Thunderstorm  : "https://www.pexels.com/download/video/6877513/",
Clear         : "https://www.pexels.com/download/video/34091733/",
Clouds        : "https://www.pexels.com/download/video/1644693/",
Rain          : "https://www.pexels.com/download/video/933704/",
Drizzle       : "https://www.pexels.com/download/video/5014477/", 
Snow          : "https://www.pexels.com/download/video/854855/",
Mist          : "https://www.pexels.com/download/video/2534297/",
Haze          : "https://www.pexels.com/download/video/2534297/",
Fog           : "https://www.pexels.com/download/video/854855/",
Dust          : "https://www.pexels.com/download/video/2534297/",
Smoke         : "https://www.pexels.com/download/video/2534297/",
Sand          : "https://www.pexels.com/download/video/2055056/",
Ash           : "https://www.pexels.com/download/video/5596907/",
Squall        : "https://www.pexels.com/download/video/14867477/",
Tornado       : "https://www.pexels.com/download/video/853833/",
};

window.onload = function (){
    this.navigator.geolocation.getCurrentPosition(function(position){
        console.log(position);
        let lat = position.coords.latitude;
        let lon = position.coords.longitude;
        let apikey ="eeb224a1ea675ac5af4cfff602a9a3c0";
        let api = fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apikey}`);
        api.then(res=>res.json()).then(function(data){
            console.log(data);
            console.log(data.name);
            document.getElementById("location").innerHTML= data.name;
            document.getElementById("main").innerHTML=data.weather[0].main;
            document.getElementById("temp").innerHTML=Math.round(data.main.temp-273.15);
            document.getElementById("speed").innerHTML=Math.round(data.wind.speed*3.6);
            let maindata = data.weather[0].main;
            console.log(maindata);
            console.log(weathervideos[maindata]);
            document.getElementById("backgroundVideo").src=weathervideos[maindata];
            
        });
    });
};

function weatherBasedLocation(){
    let loc = document.getElementById("locationInp").value;
    let data = fetch(`https://api.openweathermap.org/data/2.5/weather?q=${loc}&appid=eeb224a1ea675ac5af4cfff602a9a3c0`);
    data.then(res=>res.json()).then(function(data){
         console.log(data);
            console.log(data.name);
            document.getElementById("location").innerHTML= data.name;
            document.getElementById("main").innerHTML=data.weather[0].main;
            document.getElementById("temp").innerHTML=Math.round(data.main.temp-273.15);
            document.getElementById("speed").innerHTML=Math.round(data.wind.speed*3.6);
            let maindata = data.weather[0].main;
            console.log(maindata);
            console.log(weathervideos[maindata]);
            document.getElementById("backgroundVideo").src=weathervideos[maindata];
    });
}