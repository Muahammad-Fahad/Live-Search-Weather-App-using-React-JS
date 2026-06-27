import React, { useEffect, useState } from "react";

const Weather = () => {
  const [city, setcity] = useState(null);
  const [search, setsearch] = useState("Sialkot");

  useEffect(() => {
    const fetchapi = async () => {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${search}&units=metric&appid=c0c6cdbf45d258421ebe5a4fac0e447b`;

      const response = await fetch(url);
      const resjson = await response.json();

      setcity(resjson);
    };

    fetchapi();
  }, [search]);

  return (
    <>
      <div className="box">
        <div className="inputdata">
          <input
            type="search"
            className="inputField"
            placeholder="Enter City..."
            value={search}
            onChange={(event) => {
              setsearch(event.target.value);
            }}
          />
        </div>

        {!city ? (
          <p>No data found</p>
        ) : (
          <>
            <div className="info">
              <h2 className="location">
                <i className="fas fa-street-view"></i> {search}
              </h2>

              <h1 className="temp">
                {city.main?.temp}°C
              </h1>

              <h3 className="tempmin_max">
                Min : {city.main?.temp_min}°C | Max : {city.main?.temp_max}°C
              </h3>
            </div>

            <div className="wave -one"></div>
            <div className="wave -two"></div>
            <div className="wave -three"></div>
          </>
        )}
      </div>
    </>
  );
};

export default Weather;