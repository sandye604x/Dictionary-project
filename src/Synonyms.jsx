import "./Synonyms.css";

export default function Synonyms (props) {

    if (props.synonyms && props.synonyms.length > 0) {
      return (
       <div className="Synonyms">
        <ul><strong>Synonyms:</strong>
        {props.synonyms.map(function(synonym,index) {
         return (
            <div>
            <li key={index}>{synonym}</li></div>
        );
       })}
       </ul>
     </div>
    );
  } else {
    return null; 
  }
}