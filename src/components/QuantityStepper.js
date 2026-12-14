function QuantityStepper(props) {
  return (
    <div className="quantite">
      <button
        type="button"
        aria-label="Diminuer la quantité"
        disabled={props.valeur <= 1}
        onClick={() => props.onChange(props.valeur - 1)}
      >
        -
      </button>
      <span>{props.valeur}</span>
      <button
        type="button"
        aria-label="Augmenter la quantité"
        disabled={props.valeur >= 10}
        onClick={() => props.onChange(props.valeur + 1)}
      >
        +
      </button>
    </div>
  );
}

export default QuantityStepper;
