namespace AlgorithmVisualiser.Business.Models;

public class SortingResult
{
  /// <summary>
  /// List of numbers after sorting is complete
  /// </summary>
  public required List<int> FinalNumbers {get; set;}

  /// <summary>
  /// List of sorting steps the algorithm took
  /// </summary>
  public required List<Operation> SortingSteps {get; set;}
}