
import { useState, useEffect } from "react";

function App() {
  let [countries, setCountries] = useState([]);

  const fetchCountryData = async () => {
    try {
      const res = await fetch("https://xcountries-backend.labs.crio.do/all");

      const data = await res.json();
      setCountries(data);
    } catch (error) {
     console.error("Error fetching data:", error);


    }
  };

  useEffect(() => {
    fetchCountryData();
  }, []);

  return (
    <div className="d-flex flex-wrap " style={{ gap: "2rem" }}>
      {countries.map((country) => {
        return (
          <div
            className="d-flex flex-column 
            justify-content-center 
            align-items-center"
            key={country.cca3}
            style={{
              border: "1px solid black",
            }}
          >
            <img
              src={country.flag}
              alt={`${country.name} flag`}
              width={125}
              height={75}
            />
            <p>{country.name}</p>
          </div>
        );
      })}
    </div>
  );
}
export default App;
