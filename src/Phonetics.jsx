import "./Phonetics.css";

export default function Phonetics(props) {
    if (props.phonetics) {
    return (
        <div className="Phonetics">
          <a href={props.phonetics.audio} target="_blank">Listen</a>
          <br />
         <div className="Phonetics_text">{props.phonetics.text}</div>
        </div>
    );
  } else {
    return null;
  }
}