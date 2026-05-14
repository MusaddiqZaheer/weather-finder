
    const apiKey =
    "8d86be893d2f42a188d131751260905";

    async function getWeather(){

      const city =
      document.getElementById("cityInput").value;

      if(city === ""){

        Swal.fire({
          icon:"warning",
          title:"Input Required",
          text:"Please enter city name"
        });

        return;
      }

      const weatherUrl =
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

      try{

        const response =
        await fetch(weatherUrl);

        const data =
        await response.json();

        if(response.status !== 200){

          Swal.fire({
            icon:"error",
            title:"City Not Found",
            text:"Please enter valid city"
          });

          return;
        }

        document.getElementById("temp").innerText =
        data.current.temp_c + "°C";

        document.getElementById("city").innerText =
        data.location.name;

        document.getElementById("condition").innerText =
        data.current.condition.text;

        document.getElementById("humidity").innerText =
        data.current.humidity + "%";

        document.getElementById("wind").innerText =
        data.current.wind_kph + " km/h";

        document.getElementById("container")
        .classList.add("flip");

      }

      catch(error){

        Swal.fire({
          icon:"error",
          title:"Error",
          text:"Something went wrong"
        });

      }

    }

    function goBack(){

      document.getElementById("container")
      .classList.remove("flip");

    }