import { useState } from "react";
import Results from "./Results";
import "./Dictionary.css";
import "./Results.css";
import axios from "axios";

export default function Dictionary (props) {
  const [keyword, setKeyword] =useState(props.defaultkeyword);
  const [results, setResults] = useState (null);
  const [ loaded, setLoaded] = useState (false);

    function handleKeywordChange (event) {
     setKeyword (event.target.value);
    }

    function handleResponse (response) {
     setResults(response.data[0]);
    }

    function handleSubmit (event) {
     event.preventDefault();
     search();
    }

    function load() {
      setLoaded(true);
      search();
    }

    function search() {
     let apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en_US/${keyword}`;
     axios.get(apiUrl).then(handleResponse);
    }

    if (loaded) {
    return (
     <div className="Dictionary">
      <section>
        <form className="search-form" onSubmit={handleSubmit}>
          <input type="search" className="search-input" autoFocus={true} placeholder="Enter a word..." onChange={handleKeywordChange} />
          <button type="submit" className="search-button" aria-label="search">🔍</button>
        </form>
        <div className="hint"> Suggested words: sunset, yoga, etc..</div>
        </section>
        <Results results= {results}/>
        
     </div>
        
    );
   } else {
    load();
    return "Loading.."; 
   }
}