using AlgorithmVisualiser.Business.Interfaces;
using AlgorithmVisualiser.Business.Models;

namespace AlgorithmVisualiser.Business.Services;

public class SortingService: ISortingService
{
  /// <inheritdoc />
  public SortingResult BubbleSort(List<int> numbers)
  {
    bool isOrdered = false;
    List<Operation> sortingSteps = new List<Operation> {};

    while (!isOrdered)
    {
      isOrdered = true;

      for (int i=0; i < numbers.Count() - 1; i++)
        {
          Operation currentComparison = new Operation
            {
              OperationType = "compare",
              IndicesInvolved = new List<int> {i, i+1}
            };

            sortingSteps.Add(currentComparison);

          if (numbers[i] > numbers[i+1])
          {
            int temp = numbers[i];
            numbers[i] = numbers[i+1];
            numbers[i+1] = temp;

            Operation currentOperation = new Operation
            {
              OperationType = "swap",
              IndicesInvolved = new List<int> {i, i+1}
            };

            sortingSteps.Add(currentOperation);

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
}