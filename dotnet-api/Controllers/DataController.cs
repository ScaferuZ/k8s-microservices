using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class DataController : ControllerBase
{
    [HttpGet]
    public IActionResult GetData()
    {
        var data = new { Message = "Hello from the Dotnet API! Time is " + DateTime.UtcNow.ToLongTimeString() };
        return Ok(data);
    }
}
