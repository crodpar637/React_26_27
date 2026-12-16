"use strict";

function MyApp() {
  const [count, setCount] = React.useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>Counters that update together</h1>
      <MyButton count={count} handler={handleClick} /> {/* Se pasan como parámetros al constructor */}
      <MyButton count={count} handler={handleClick} />
    </div>
  );
}

function MyButton({ count, handler }) { {/* Constructor de componente con parámetros */}
  return (
    <button onClick={handler}>
      Clicked {count} times
    </button>
  );
}
const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<MyApp />);


