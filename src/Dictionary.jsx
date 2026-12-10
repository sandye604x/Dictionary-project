import { useState } from "react";

export default function Dictionary () {
  const [keyword, setKeyword] =useState("");
  const [message, setMessage] = useState ("");

    function handleKeywordChange (event) {
     setKeyword (event.target.value);
     
    }

    function search(event) {
     event.preventDefault();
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