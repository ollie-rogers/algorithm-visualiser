using System.ComponentModel.DataAnnotations;

namespace AlgorithmVisualiser.Api.Dtos;

public class SortingRequestDto
{
  [Required]
  public required List<int> Numbers {get; set;}
}