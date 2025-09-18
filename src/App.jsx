import './App.css'
import Counter from './counter';
import EvenNumber from './even';

function App() {
  function handleClick (){
    alert('I am Clicked')
  }

  const handleClick3 = () => alert('Clicked 3')
  const handleAdd5 = (num) => {
    const addNum = num + 5;
    alert(addNum)
  }
  

  return (
    <>
      
      <h1>Vite + React</h1>
      <Counter></Counter>
      <EvenNumber></EvenNumber>



      <button onClick={handleClick}>Click Me</button>
      <button onClick={function handleClick2(){
        alert('Clicked 2')
      }}>Clicked Me 2</button>
      <button onClick={handleClick3}>Click Me 3</button>
      <button onClick={() => alert('Clicked 4')}>click Me 4</button>
      <button onClick={() => handleAdd5(10)}> Add 5</button>
      
    </>
  )
}

export default App
