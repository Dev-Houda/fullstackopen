import axios from "axios";
import { useEffect, useState } from "react";

const App = () => {
  const [value, setValue] = useState("");
  const [query, setQuery] = useState("");
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    axios
      .get(`https://studies.cs.helsinki.fi/restcountries/api/all`)
      .then((response) => response.data)
      .then((data) => {
        const filteredData = data.filter((country) =>
          country.name.common.toLowerCase().startsWith(query.toLowerCase()),
        );
        setCountries(filteredData);
      })
      .catch((error) => console.log(error));
  }, [query]);

  const onSearch = (event) => {
    event.preventDefault();
    setQuery(value);
  };

  return (
    <div>
      <form onSubmit={onSearch}>
        find countries{" "}
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      </form>
      <div>
        {countries.map((country) => (
          <p key={country.cca3}>{country.name.common}</p>
        ))}
      </div>
    </div>
  );
};

export default App;
