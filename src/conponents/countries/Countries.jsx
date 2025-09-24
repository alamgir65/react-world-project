import React, { use, useState } from 'react';
import Country from './Country';

const Countries = ({ countriesPromise }) => {

    const countriesObj = use(countriesPromise);
    const countries = countriesObj.countries;

    const [visitedCountries, setVisitedCountries] = useState([]);

    const handleVisitedCountry = (country) => {
        console.log('Handle visiteed country clicked', country.name.common);
        const newVisitedCountries = [...visitedCountries,country];
        setVisitedCountries(newVisitedCountries);
    }

    return (
        <div>
            <h1>In the countries ...</h1>
            <h3>Visited Countries : {visitedCountries.length}</h3>
            <div className='countries'>
                {
                    countries.map(country => <Country
                        key={country.ccn3.ccn3}
                        country={country}
                        handleVisitedCountry={handleVisitedCountry}
                    ></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;