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

  /// <summary>
  /// Sorts numbers by inserting them into the correct position
  /// Treats numbers already placed as sorted
  /// </summary>
  /// <param name="numbers"></param>
  /// <returns></returns>
  public SortingResult InsertionSort(List<int> numbers);
}