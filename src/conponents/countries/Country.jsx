import React, { useState } from 'react';
import './Country.css';

const Country = ({country,handleVisitedCountry}) => {

    const [visited, setVisited] = useState(false);

    // console.log(country.name);
    const handleVisited = () => {
        setVisited(!visited);
        handleVisitedCountry(country);
    }
    return (
        <div className={`country ${visited? 'visited' : 'not-visited'}`}>
            <img src={country.flags?.flags?.png} alt={country.flags?.flags?.alt} />
            <div style={{display: 'flex', justifyContent: 'space-between',alignItems:'center'}}>
                <h3>Name : {country.name.common}</h3>
                <p>Populations : {country.population?.population}</p>
            </div>
            <p>Area : {country.area.area} , {country.area.area > 300000 ? 'Big Country' : 'Small Country'}</p>

            <button onClick={handleVisited}>
                {
                    visited? 'Visited' : 'Not Visited'
                }
            </button>
        </div>
    );
};

export default Country;