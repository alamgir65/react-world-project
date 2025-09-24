
import './App.css'
import Countries from './conponents/countries/Countries'

const countriesPromise = fetch('https://openapi.programming-hero.com/api/all')
                              .then(res => res.json());
function App() {
  return (
    <>
      <div>
        <Countries countriesPromise = {countriesPromise}></Countries>
      </div>
    </>
  )
}

export default App
