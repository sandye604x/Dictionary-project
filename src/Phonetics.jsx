import "./Results.css";

export default function Phonetics(props) {
    return (
        <div className="Phonetics">
          <a href={props.phonetics.audio} target="_blank"></a><br />
         {props.phonetics.text}
        </div>
    );
}