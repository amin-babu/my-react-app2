import './App.css';
import Counter from './counter';
import Batsman from './batsman';

function App() {
  function handlerClick(){
    alert('i am Clicked!');
  }

  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  }

  return (
    <>
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>

      <button onClick={handlerClick}>click Here</button>
      <button onClick={function(){alert('Hello Tour!')}}>Tour Helllo</button>
      <button onClick={()=> handleAdd5(107)}>ADD-5</button>
    </>
  )
}

export default App
