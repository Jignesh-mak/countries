import React, { useEffect, useState } from 'react'
import countriesData from '../countriesData'
import CountryCard from './CountryCard'
import CountriesListShimmer from './CountriesListShimmer'
import useFilter from "../hooks/useFilter";
export default function CountriesList({ query }) {
  // const [countriesData, setCountriesData] = useState([])
  
  // useEffect(() => {
  //   fetch('https://restcountries.com/v3.1/all')
  //     .then((res) => res.json())
  //  iv>   .then((data) => {
  //       setCountriesData(data)
  //   })
  // }, [])
  const filteredCountries = useFilter(
    countriesData,
    query,
    (country, query) =>
      country.name.common.toLowerCase().includes(query.toLowerCase()) || country.region.toLowerCase().includes(query.toLowerCase())
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);
  return (
    <>
      {loading ? (
      <CountriesListShimmer />
    ) : (
      <div className="countries-container">
        {filteredCountries.map(country => (
            <CountryCard
              key={country.name.common}
              name={country.name.common}
              flag={country.flags.svg}
              population={country.population}
              region={country.region}
              capital={country.capital?.[0]}
            />
          ))}
      </div>
    )}
    </>
  )
}