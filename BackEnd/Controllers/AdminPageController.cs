using Azure;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using shoping.Models;

namespace shoping.Controllers
{
    [ApiController]
    [Route("Admin")]
    public class AdminPageController : ControllerBase
    {
        private readonly ShopingContext _context;

        public AdminPageController(ShopingContext context)
        {
            _context = context;
        }

        [HttpGet("Data")]
        public IActionResult Get()
        {
            var QueryResult = _context.Products.ToList();
            if (QueryResult.Count != 0)
            {
                return Ok(QueryResult);
            }
            return NotFound("No products found."); 
        }

        [HttpPost("AddProductCategory")]
        public IActionResult Post([FromBody] AddProductTypeModel data)
        {
            try
            {
                var DbSet = _context.Add(data);
                _context.SaveChanges();
                return Ok();
            }
            catch (Exception e)
            {
                Console.WriteLine(e);
                return NotFound(e);
            }
            

        }
    }
}
