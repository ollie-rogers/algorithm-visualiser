using System.Runtime.CompilerServices;
using AlgorithmVisualiser.Business.Interfaces;
using AlgorithmVisualiser.Business.Models;

namespace AlgorithmVisualiser.Business.Services;

public class SortingService: ISortingService
{
  /// <inheritdoc />
  public SortingResult BubbleSort(List<int> initialNumbers)
  {
    List<int> numbers = Copy(initialNumbers);
    bool isOrdered = false;
    List<Operation> sortingSteps = new List<Operation> {};

    while (!isOrdered)
    {
      isOrdered = true;

      for (int i=0; i < numbers.Count() - 1; i++)
        {
          AddStep("compare", new List<int> {i, i+1}, sortingSteps);

          if (numbers[i] > numbers[i+1])
          {
            int temp = numbers[i];
            numbers[i] = numbers[i+1];
            numbers[i+1] = temp;

            AddStep("swap", new List<int> {i, i+1}, sortingSteps);

            isOrdered = false;
          }
        }
    }

    return new SortingResult
    {
      FinalNumbers = numbers,
      SortingSteps = sortingSteps
    };
  }

  public SortingResult InsertionSort(List<int> initialNumbers)
  {
    List<int> numbers = Copy(initialNumbers);
    List<Operation> sortingSteps = new List<Operation> {};

    for (int i=0; i < numbers.Count(); i++)
    {
      int currentNumber = numbers[i];

      for (int j=0; j < i; j++)
      {
        int numberToCompare = numbers[j];

        AddStep("compare", new List<int> {i, j}, sortingSteps);

        if (currentNumber < numberToCompare)
        {
          AddStep("insert", new List<int> {i, j}, sortingSteps);

          Insert(i, j, numbers);
          break;
        }
      }
    }

    return new SortingResult
    {
      FinalNumbers = numbers,
      SortingSteps = sortingSteps
    };
  }

  private List<int> Copy(List<int> numbersToCopy)
  {
    List<int> copiedNumbers = new();

    foreach (int number in numbersToCopy)
    {
      copiedNumbers.Add(number);
    }

    return copiedNumbers;
  }

  private void AddStep(string operation, List<int> indicesInvolved, List<Operation> sortingSteps)
  {
    Operation newOperation = new Operation
    {
      OperationType = operation,
      IndicesInvolved = indicesInvolved
    };

    sortingSteps.Add(newOperation);
  }

  private void Insert(int fromIndex, int atIndex, List<int> targetList)
  {
    int numberToInsert = targetList[fromIndex];

    for (int i=fromIndex-1; i >= atIndex; i--)
    {
      targetList[i+1] = targetList[i];
    }

    targetList[atIndex] = numberToInsert;
  }
}