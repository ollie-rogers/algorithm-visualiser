namespace AlgorithmVisualiser.Business.Models;

public class Operation
{
  /// <summary>
  /// Type of operation the algorithm is performing
  /// </summary>
  public required string OperationType {get; set;}

  /// <summary>
  /// List of indices involved in the operation process
  /// </summary>
  public required List<int> IndicesInvolved {get; set;}
}