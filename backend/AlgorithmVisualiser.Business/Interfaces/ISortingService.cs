using AlgorithmVisualiser.Business.Models;

namespace AlgorithmVisualiser.Business.Interfaces;

public interface ISortingService
{
  /// <summary>
  /// Sorts numbers by iteratively comparing adjacent numbers
  /// and swaps when they are out of order.
  /// </summary>
  /// <param name="numbers">The numbers to sort</param>
  /// <returns>The sorted list of numbers</returns>
  public SortingResult BubbleSort(List<int> numbers);
}