function Champ(props) {
  const classe =
    'champ' + (props.complet ? ' complet' : '') + (props.error ? ' champ-erreur' : '');

  return (
    <div className={classe}>
      <label htmlFor={props.name}>{props.label}</label>
      <input
        type="text"
        id={props.name}
        name={props.name}
        value={props.value}
        placeholder={props.placeholder}
        onChange={props.onChange}
      />
      {props.error && <p className="message-erreur">{props.error}</p>}
    </div>
  );
}

export default Champ;
