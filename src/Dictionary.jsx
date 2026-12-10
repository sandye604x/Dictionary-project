import { useState } from "react";
import Results from "./Results";
import "./Dictionary.css";
import "./Results.css";
import axios from "axios";

export default function Dictionary () {
  const [keyword, setKeyword] =useState("");
  const [results, setResults] = useState (null);

    function handleKeywordChange (event) {
     setKeyword (event.target.value);
    }

    function handleResponse (response) {
     setResults(response.data[0]);
    }

    function search(event) {
     event.preventDefault();

     let apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en_US/${keyword}`;

     axios.get(apiUrl).then(handleResponse);
    }

    return (
     <div className="Dictionary">
        <form className="search-form" onSubmit={search}>
          <input type="search" className="search-input" autoFocus={true} placeholder="Enter a word..." onChange={handleKeywordChange} />
          <button type="submit" className="search-button" aria-label="search">🔍</button>
        </form>
        <br />
        <Results results= {results}/>
        
     </div>
        
    );
}