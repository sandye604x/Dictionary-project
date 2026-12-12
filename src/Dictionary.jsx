import { useState } from "react";
import Results from "./Results";
import Photos from "./Photos";
import "./Dictionary.css";
import "./Results.css";
import axios from "axios";

export default function Dictionary (props) {
  const [keyword, setKeyword] =useState(props.defaultkeyword);
  const [results, setResults] = useState (null);
  const [ loaded, setLoaded] = useState (false);
  const [photos, setPhotos] = useState(null);

    function handleKeywordChange (event) {
     setKeyword (event.target.value);
    }

    function handleResponse (response) {
     setResults(response.data[0]);
    }

    function handlePixabayResponse(response) {
      console.log(response.data);
      setPhotos(response.data.hits);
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

      let pixabay_apikey= "59120843-afd2d796dfc9d770f6aee49c8";
      let pixabay_apiUrl = `https://pixabay.com/api/?key=${pixabay_apikey}&q=${encodeURIComponent(keyword)}&image_type=photo&per_page=9`;
      axios.get(pixabay_apiUrl).then(handlePixabayResponse);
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
        <Results results= {results} />
        <Photos photos = {photos} />
     </div>
        
    );
   } else {
    load();
    return "Loading.."; 
   }
}