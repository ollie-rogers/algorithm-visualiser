import { useState } from "react";
import './App.css'


function findLargest(numbers: number[]): number {
  let largestNumber: number = numbers[0];

  numbers.forEach(x => { 
    if(x>largestNumber) {
      largestNumber = x
    }
  });

  return largestNumber;
}


function incrementAll(numbers: number[]): number[] {
  return numbers.map(x => x+1);
}


function generateNumbers(): number[] {
  const newNumbers: number[] = [];
  const randomLength = Math.floor(Math.random()*10) + 1;

  for (let i=0; i < randomLength; i++) {
    newNumbers[i] = Math.floor(Math.random()*10) + 1;
  }

  return newNumbers;
}


function App() {
  const [numbers, setNumbers] = useState<number[]>([]);

  let largestNumberDisplay = null;
  let incrementAllButton = null;
  let generateNumbersButton = null;

  function incrementButtonClick() {
    setNumbers(previousNumbers => incrementAll(previousNumbers));
  }

  function generateNumbersClick() {
    setNumbers(generateNumbers());
  }

  if (numbers.length > 0) {
    largestNumberDisplay = 
      <div>
        Largest number = {findLargest(numbers)}
      </div>

    incrementAllButton = 
      <button className="incrementButton" onClick={incrementButtonClick}>
        Increment all
      </button>
  }

  return (
    <>
      <section className="title">
        <h1>Visualiser Application</h1>
      </section>
      <section>
        <button className="generateButton" onClick={generateNumbersClick}>
          Generate New Random Numbers
        </button>
      </section>
      <section className = "barContainer">
        {numbers.map((x, index) => {
          if (x>5) {
            return <div className="redBar" key={index} style={{height: 40*x}}>{x}</div>
          }
          else {
            return <div className="blueBar" key={index} style={{height: 40*x}}>{x}</div>
          }
        } )}
      </section>
      <section>
        {largestNumberDisplay}
      </section>
      <section>
        {incrementAllButton}
      </section>
    </>
  );
}

export default App