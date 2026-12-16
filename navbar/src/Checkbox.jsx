function Checkbox({ name, text, value, manejador }) {
  return (
    <>
      <div className="form-check">
        <input
          className="form-check-input"
          type="checkbox"
          value={value}
          name={name}
          id={name}
          onChange={(e) => manejador(e)}  
        />
        <label className="form-check-label" htmlFor="checkDefault">
         {text}
        </label>
      </div>
    </>
  );
}

export default Checkbox;
