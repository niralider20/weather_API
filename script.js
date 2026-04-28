// Weather Code to Emoji Map
var emojiMap = {
  113: '☀️',  
  116: '⛅',  
  119: '☁️',  
  122: '☁️', 
  143: '🌫️', // Mist
  176: '🌦️', // Patchy rain nearby
  179: '🌨️', // Patchy snow nearby
  182: '🌧️', // Sleet
  185: '🌧️',
  200: '⛈️', // Thundery outbreaks
  227: '❄️', // Blowing snow
  230: '❄️', // Blizzard
  248: '🌫️', // Fog
  260: '🌫️', // Freezing fog
  263: '🌦️',
  266: '🌧️',
  281: '🌧️',
  284: '🌧️',
  293: '🌦️',
  296: '🌧️',
  299: '🌧️',
  302: '🌧️',
  305: '🌧️',
  308: '🌧️',
  311: '🌧️',
  314: '🌧️',
  317: '🌨️',
  320: '🌨️',
  323: '🌨️',
  326: '❄️',
  329: '❄️',
  332: '❄️',
  335: '❄️',
  338: '❄️',
  350: '🌧️',
  353: '🌦️',
  356: '🌧️',
  359: '🌧️',
  362: '🌨️',
  365: '🌨️',
  368: '🌨️',
  371: '❄️',
  374: '🌧️',
  377: '🌧️',
  386: '⛈️',
  389: '⛈️',
  392: '⛈️',
  395: '⛈️'
};


var cityInput   = document.getElementById('cityInput');
var searchBtn   = document.getElementById('searchBtn');
var weatherCard = document.getElementById('weatherCard');
var errorBox    = document.getElementById('errorBox');
var loading     = document.getElementById('loading');
var errorMsg    = document.getElementById('errorMsg');

function show(el) {
  el.classList.add('visible');
}

function hide(el) {
  el.classList.remove('visible');
}

function setText(id, val) {
  document.getElementById(id).textContent = val;
}

function formatDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
}


function renderWeather(data) {
  var current = data.current_condition[0];
  var area    = data.nearest_area[0];

  var cityName   = area.areaName[0].value;
  var country    = area.country[0].value;
  var tempC      = current.temp_C;
  var feelsLike  = current.FeelsLikeC;
  var humidity   = current.humidity;
  var windKmph   = current.windspeedKmph;
  var visibility = current.visibility;
  var condCode   = parseInt(current.weatherCode);
  var condDesc   = current.weatherDesc[0].value;
  var emoji      = emojiMap[condCode] || '🌡️';


  setText('cityName',    cityName);
  setText('cityCountry', country);
  setText('dateStr',     formatDate());
  document.getElementById('weatherIcon').textContent = emoji;
  setText('tempVal',     tempC);
  setText('condText',    condDesc);
  setText('humidity',    humidity + '%');
  setText('wind',        windKmph);
  setText('visibility',  visibility + ' km');
  setText('feelsLike',   feelsLike + '°C');

  show(weatherCard);
}


function fetchWeather(city) {
  if (!city.trim()) return;

  hide(weatherCard);
  hide(errorBox);
  show(loading);
  searchBtn.disabled = true;

  var url = 'https://wttr.in/' + encodeURIComponent(city) + '?format=j1';

  fetch(url)
    .then(function(response) {
      if (!response.ok) {
        throw new Error('City not found. Please check the spelling and try again.');
      }
      return response.json();
    })
    .then(function(data) {
      if (!data.current_condition || data.current_condition.length === 0) {
        throw new Error('City not found. Please try again.');
      }
      hide(loading);
      renderWeather(data);
    })
    .catch(function(err) {
      hide(loading);
      errorMsg.textContent = err.message || 'Something went wrong. Please try again.';
      show(errorBox);
    })
    .finally(function() {
      searchBtn.disabled = false;
    });
}

searchBtn.addEventListener('click', function() {
  fetchWeather(cityInput.value);
});

cityInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    fetchWeather(cityInput.value);
  }
});
