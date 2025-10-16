function initMap() {
  // Координати Запоріжжя
  const polytechnic = { lat: 47.8277599, lng: 35.105679 };

  // Створення карти
  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 15,
    center: polytechnic,
    mapTypeId: google.maps.MapTypeId.ROADMAP,
  });

  // Додавання маркера
  new google.maps.Marker({
    position: polytechnic,
    map: map,
    title: "Запоріжжя",
  });

  // Збереження посилання на карту для подальшого використання
  window.map = map;

  // Ініціалізація панорами
  initPanorama();
}

// Ініціалізація панорами
function initPanorama() {
  const panorama = new google.maps.StreetViewPanorama(
    document.getElementById("panorama"),
    {
      position: { lat: 49.8326, lng: 23.993 },
      pov: { heading: 165, pitch: 0 },
      zoom: 1,
    }
  );
}

// Зміна стилю карти
function changeMapStyle() {
  // Приклад зміни типу карти
  if (window.map.getMapTypeId() === google.maps.MapTypeId.ROADMAP) {
    window.map.setMapTypeId(google.maps.MapTypeId.SATELLITE);
  } else {
    window.map.setMapTypeId(google.maps.MapTypeId.ROADMAP);
  }
}

// Показати маршрут (спрощений приклад)
function showRoute() {
  // Тут буде код для побудови маршруту
  alert(
    "Функціонал побудови маршруту буде реалізований з використанням Directions API"
  );
}

// Для погоди
// Отримання погоди для Запоріжжя
async function getWeather() {
  const weatherDiv = document.getElementById("weather");

  try {
    // Використовуємо безкоштовний API Open-Meteo
    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=47.8388&longitude=35.1396&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=Europe/Kiev"
    );

    if (!response.ok) throw new Error("Помилка завантаження");

    const data = await response.json();
    const current = data.current;

    // Перетворення коду погоди на опис та emoji
    const weatherCodes = {
      0: { desc: "Ясно", icon: "☀️" },
      1: { desc: "Переважно ясно", icon: "🌤️" },
      2: { desc: "Частково хмарно", icon: "⛅" },
      3: { desc: "Хмарно", icon: "☁️" },
      45: { desc: "Туман", icon: "🌫️" },
      48: { desc: "Туман", icon: "🌫️" },
      51: { desc: "Легка мряка", icon: "🌦️" },
      53: { desc: "Мряка", icon: "🌦️" },
      55: { desc: "Сильна мряка", icon: "🌧️" },
      61: { desc: "Невеликий дощ", icon: "🌧️" },
      63: { desc: "Дощ", icon: "🌧️" },
      65: { desc: "Сильний дощ", icon: "⛈️" },
      71: { desc: "Невеликий сніг", icon: "🌨️" },
      73: { desc: "Сніг", icon: "❄️" },
      75: { desc: "Сильний сніг", icon: "❄️" },
      77: { desc: "Снігові зерна", icon: "🌨️" },
      80: { desc: "Злива", icon: "🌧️" },
      81: { desc: "Злива", icon: "⛈️" },
      82: { desc: "Сильна злива", icon: "⛈️" },
      85: { desc: "Снігопад", icon: "🌨️" },
      86: { desc: "Сильний снігопад", icon: "❄️" },
      95: { desc: "Гроза", icon: "⛈️" },
      96: { desc: "Гроза з градом", icon: "⛈️" },
      99: { desc: "Сильна гроза з градом", icon: "⛈️" },
    };

    const weather = weatherCodes[current.weather_code] || {
      desc: "Невідомо",
      icon: "🌡️",
    };

    weatherDiv.innerHTML = `
                    <div class="weather-city">📍 Запоріжжя</div>
                    <div class="weather-main">
                        <div class="weather-icon">${weather.icon}</div>
                        <div class="weather-temp">${Math.round(
                          current.temperature_2m
                        )}°C</div>
                    </div>
                    <div class="weather-description">${weather.desc}</div>
                    <div class="weather-details">
                        <div class="weather-detail">
                            <div class="detail-label">Відчувається як</div>
                            <div class="detail-value">${Math.round(
                              current.apparent_temperature
                            )}°C</div>
                        </div>
                        <div class="weather-detail">
                            <div class="detail-label">Вологість</div>
                            <div class="detail-value">${
                              current.relative_humidity_2m
                            }%</div>
                        </div>
                        <div class="weather-detail">
                            <div class="detail-label">Вітер</div>
                            <div class="detail-value">${Math.round(
                              current.wind_speed_10m
                            )} км/год</div>
                        </div>
                        <div class="weather-detail">
                            <div class="detail-label">Опади</div>
                            <div class="detail-value">${
                              current.precipitation
                            } мм</div>
                        </div>
                    </div>
                `;
  } catch (error) {
    weatherDiv.innerHTML = `
                    <div class="error">
                        ❌ Не вдалося завантажити дані про погоду<br>
                        <small>Спробуйте оновити сторінку</small>
                    </div>
                `;
  }
}

// Завантаження погоди при завантаженні сторінки
getWeather();

// Оновлення погоди кожні 10 хвилин
setInterval(getWeather, 600000);
