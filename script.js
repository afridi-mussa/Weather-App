const API_KEY = "11a921aeaca19cadd49fa5ef24b396f9";

// DOM Elements
const cityInput = document.getElementById("cityInput");
const getWeatherBtn = document.getElementById("getWeather");
const weatherResult = document.getElementById("weatherResult");

// Fetch Weather
const fetchWeather = async (city) => {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    weatherResult.innerHTML = `<p style="color:red">${error.message}</p>`;
  }
};

// Display Weather
const displayWeather = ({ name, main: { temp }, weather }) => {
  const { description, icon } = weather[0];
  weatherResult.innerHTML = `
    <h2>${name}</h2>
    <p>Temperature: ${temp}°C</p>
    <p>Condition: ${description}</p>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
  `;
};

// Event Listener
getWeatherBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    fetchWeather(city);
  } else {
    weatherResult.innerHTML = `<p style="color:orange">Please enter a city name.</p>`;
  }
});


//   Bright White Sparks Animation using cos & sin angles
const c = document.getElementById("canvas"), 
      ctx = c.getContext("2d");
c.width = innerWidth; 
c.height = innerHeight;

class Spark {
  constructor() {
    this.x = Math.random()*c.width;
    this.y = Math.random()*c.height;
    this.s = 1 + Math.random()*1.2;   
    this.a = Math.random()*2*Math.PI;
    this.v = this.s**2/5;
    this.alpha = 0.8 + Math.random()*0.2; 
  }
  move() {
    this.x += this.v*Math.cos(this.a);
    this.y += this.v*Math.sin(this.a);
    this.a += (Math.random()-.5)*0.25;
    return this.x>0&&this.x<c.width&&this.y>0&&this.y<c.height;
  }
  draw() {
    let g = ctx.createRadialGradient(this.x,this.y,0,this.x,this.y,this.s*5);
    g.addColorStop(0,`rgba(255,255,255,1)`);    
    g.addColorStop(0.3,`rgba(255,255,255,${this.alpha})`); 
    g.addColorStop(1,"rgba(255,255,255,0)");   
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(this.x,this.y,this.s*5,0,2*Math.PI);
    ctx.fill();
  }
}

let sparks=[];  
function loop(){
  requestAnimationFrame(loop);
  ctx.clearRect(0,0,c.width,c.height);
  if(sparks.length<150) sparks.push(new Spark());
  sparks=sparks.filter(sp=>sp.move()&&(sp.draw(),true));
}
addEventListener("resize",()=>{c.width=innerWidth;c.height=innerHeight;});
loop();
