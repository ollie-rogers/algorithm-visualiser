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


function wait(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}


function App() {
  const sortingSteps: number[][] = [
    [5, 4, 3, 2, 1],
    [4, 3, 2, 1, 5],
    [3, 2, 1, 5, 4],
    [2, 1, 5, 4, 3],
    [1, 5, 4, 3, 2],
    [5, 4, 3, 2, 1],
    [4, 3, 2, 1, 5],
    [3, 2, 1, 5, 4],
    [2, 1, 5, 4, 3],
    [1, 5, 4, 3, 2],
    [5, 4, 3, 2, 1],
    [4, 3, 2, 1, 5],
    [3, 2, 1, 5, 4],
    [2, 1, 5, 4, 3],
    [1, 5, 4, 3, 2],
    [5, 4, 3, 2, 1],
    [4, 3, 2, 1, 5],
    [3, 2, 1, 5, 4],
    [2, 1, 5, 4, 3],
    [1, 5, 4, 3, 2],
  ]
  const maxStep: number = sortingSteps.length;

  const [numbers, setNumbers] = useState<number[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(0);

  let largestNumberDisplay = null;
  let incrementAllButton = null;

  function incrementButtonClick() {
    setNumbers(previousNumbers => incrementAll(previousNumbers));
  }

  function generateNumbersClick() {
    setNumbers(generateNumbers());
  }

  async function sortNumbers() {
    for (let i = 0; i < maxStep - 1; i++) {
      await wait(500);
      setCurrentStep(currentStep => ++currentStep);
    }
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
      <section>
        <h2>Sorting Numbers</h2>
        <div className="barContainer">
          {sortingSteps[currentStep].map((x, index) => <div className="sortBar" key={index} style={{height: x*60}}>{x}</div>)}
        </div>
        <button className="sortButton" onClick={sortNumbers}>
          Sort numbers
        </button>
      </section>
    </>
  );
}

export default App