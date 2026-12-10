import { useState } from "react";
import axios from "axios";

export default function Dictionary () {
  const [keyword, setKeyword] =useState("");
  const [message, setMessage] = useState ("");

    function handleKeywordChange (event) {
     setKeyword (event.target.value);
    }

    function handleResponse (response) {
     console.log(response.data[0]);
    }

    function search(event) {
     event.preventDefault();

     let apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en_US/${keyword}`;

     axios.get(apiUrl).then(handleResponse);

     setMessage(`Searching for ${keyword} definition..`);
    }

    return (
     <div className="Dictionary">
        <form className="search-form" onSubmit={search}>
          <input type="search" className="search-input" autoFocus={true} placeholder="Enter a word..." onChange={handleKeywordChange} />
          <button type="submit" className="search-button" aria-label="search">🔍</button>
        </form>
        <br />
        <p>{message}</p>
     </div>
        
    );
}