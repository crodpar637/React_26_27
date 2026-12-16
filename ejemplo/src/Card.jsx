function Card({ urlImagen, titulo, texto }) {
  return (
    <>
      <div className="card" style={{ width: "18rem" }}> 
        <img src={urlImagen} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">{titulo}</h5>
          <p className="card-text">{texto}</p>
        </div>
      </div>
    </>
  );
}

export default Card;
