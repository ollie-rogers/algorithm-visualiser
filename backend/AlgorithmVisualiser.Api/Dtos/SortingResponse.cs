using AlgorithmVisualiser.Business.Models;

namespace AlgorithmVisualiser.Api.Dtos;

public class SortingResponseDto
{
  /// <summary>
  /// Initial numbers before sorting
  /// </summary>
  public required List<int> InitialNumbers {get; set;}

  /// <summary>
  /// List of steps the algorithm performed
  /// </summary>
  public required List<Operation>? SortingSteps {get; set;}

  /// <summary>
  /// List of numbers after sorting
  /// </summary>
  public required List<int> FinalNumbers {get; set;}
}