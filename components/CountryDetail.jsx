import React, { useEffect, useState} from 'react'
import countriesData from '../countriesData'
import './CountryDetail.css'
import { Link, useParams } from "react-router-dom";
import CountryDetailShimmer from './CountryDetailShimmer';
import { ThemeContext } from '../contexts/ThemeContext';
import { useTheme } from '../hooks/useTheme';
const countriesByCode = Object.fromEntries(
  countriesData.map((country) => [country.cca3, country])
);

export default function CountryDetail() {
  const [isDark] = useTheme()
  const { country } = useParams()
  const countryName = decodeURIComponent(country);
  const [countryData, setCountryData] = useState(undefined)
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      const data = countriesData.find(
        country => country.name.common === countryName
      );

      setCountryData(data || null);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countryName]);

  
  
  if (countryData === null) {
    return (
      <main className={`${isDark ? 'dark' : ''}`}>
        <div className="country-details-container">
          <h2>Country Not Found</h2>
        </div>
      </main>
    );
  }

  if (loading) {
    return (
      <main className={`${isDark ? 'dark' : ''}`}>
        <div className="country-details-container">
          <span className="back-button" onClick={() => history.back()}>
            <i className="fa-solid fa-arrow-left"></i>&nbsp; Back
          </span>
          <CountryDetailShimmer />
        </div>
      </main>
    );
  }
  
  return(
    
    <main className={`${isDark? 'dark' : ''}`}>
      <div className="country-details-container">
        <span className="back-button" onClick={() => history.back()}>
          <i className="fa-solid fa-arrow-left"></i>&nbsp; Back
        </span>
        <div className="country-details">
          <img src={countryData.flags.svg} alt={`${countryData.name.common} flag`} />
          <div className="details-text-container">
            <h1>{countryData.name.common}</h1>
            <div className="details-text">
              <p>
                <b>Native Name: {
                  countryData.name.nativeName
                  ? Object.values(countryData.name.nativeName)[0].common
                  : countryData.name.common
                }
                </b>
                <span className="native-name"></span>
              </p>
              <p>
                <b>
                  Population: {countryData.population.toLocaleString('en-IN')}
                </b>
                <span className="population"></span>
              </p>
              <p>
                <b>Region: {countryData.region}</b>
                <span className="region"></span>
              </p>
              <p>
                <b>Sub Region: {countryData.subregion}</b>
                <span className="sub-region"></span>
              </p>
              <p>
                <b>Capital: {countryData.capital?.join(", ") || "N/A"}</b>
                <span className="capital"></span>
              </p>
              <p>
                <b>Top Level Domain: {countryData.tld.join(", ")}</b>
                <span className="top-level-domain"></span>
              </p>
              <p>
                <b>Currencies: { 
                countryData.currencies
                  ? Object.values(countryData.currencies)
                      .map(currency => currency.name)
                      .join(", ")
                  : "N/A"
                }</b>
                <span className="currencies"></span>
              </p>
              <p>
                <b>Languages: {
                  countryData.languages
                  ? Object.values(countryData.languages).join(", ")
                  : "N/A"
                }</b>
                <span className="languages"></span>
              </p>
            </div>
            {countryData.borders?.length > 0 && (
              <div className="border-countries">
                <b>Border Countries: </b>

                {countryData.borders.map((borderCode) => {
                  const borderCountry = countriesByCode[borderCode];

                  return (
                    <Link
                      key={borderCode}
                      to={`/${encodeURIComponent(borderCountry.name.common)}`}
                    >
                      {borderCode}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
    
  )
}