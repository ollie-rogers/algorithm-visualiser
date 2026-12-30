using Microsoft.AspNetCore.Mvc;
using AlgorithmVisualiser.Business.Interfaces;
using AlgorithmVisualiser.Business.Models;
using AlgorithmVisualiser.Api.Dtos;

namespace AlgorithmVisualiser.Api.Controllers;

[ApiController]
[Route("api/sorting")]
public class SortingController: ControllerBase
{
  private readonly ISortingService _sortingService;

  public SortingController(ISortingService sortingService)
  {
    _sortingService = sortingService;
  }

  [HttpPost("bubble-sort")]
  public ActionResult<SortingResponseDto> BubbleSortHttpPost([FromBody] List<int> initialNumbers)
  {
    SortingResult sortingResult = _sortingService.BubbleSort(initialNumbers);

    SortingResponseDto sortingResponse = SortingResultToApiResponse(initialNumbers, sortingResult);

    return Ok(sortingResponse);
  }

  [HttpPost("insertion-sort")]
  public ActionResult<SortingResponseDto> InsertionSortResponse([FromBody] List<int> initialNumbers)
  {
    SortingResult sortingResult = _sortingService.InsertionSort(initialNumbers);

    SortingResponseDto sortingResponse = SortingResultToApiResponse(initialNumbers, sortingResult);

    return Ok(sortingResponse);
  }

  private SortingResponseDto SortingResultToApiResponse(List<int> initialNumbers, SortingResult sortingResult)
  {
    return new SortingResponseDto
    {
      InitialNumbers = initialNumbers,
      SortingSteps = sortingResult.SortingSteps,
      FinalNumbers = sortingResult.FinalNumbers
    };
  }
}