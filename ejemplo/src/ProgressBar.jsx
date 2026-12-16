function ProgressBar({ escala, color, rayada }) {
  
  let clasesCSS = "progress-bar "  + color;

  if(rayada){
    clasesCSS += " progress-bar-striped";
  }
  
  return (
    <>
      <div
        className="progress" 
        role="progressbar"
        aria-label="Example 20px high"
        aria-valuenow={escala}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{ height: 20 + "px" }}
      >
        <div className={ "progress-bar "  + color + ( rayada && " progress-bar-striped") } style={{ width: escala + "%" }} />
      </div>
    </>
  );
}

export default ProgressBar;
