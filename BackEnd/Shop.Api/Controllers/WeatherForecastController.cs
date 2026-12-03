using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using Shop.Domain.Repositories;
using Shop.Infrastructure.Persistence;

namespace Api.Controllers
{
    [ApiController]
    [Route("/test")]
    public class WeatherForecastController : ControllerBase
    {
        private readonly ProductContext _context;
        

        public WeatherForecastController(ProductContext context)
        {
            _context = context;
            
        }


        [HttpGet()]
        public async Task<IActionResult> Get([FromBody] ProductModel product)
        {
            if (!_context.Product.Any(x=>x.ProductName == "iphone 16"))
            {
                
            }
            else
            {
                if (product.isDataTrue())
                {
                    var a = new ProductModel(product.ProductName, product.ProductDescription);
                    a.Category = new ProductCategoryModel("testCat1");
                    a.CategoryId = 1;
                    _context.Add(a);
                    _context.SaveChanges();
                }
                else
                {
                    await Response.WriteAsync("not completed bro");
                    // return NotFound("please add all field");
                }
                
            }

            // await Response.WriteAsync("salam");
            // await _resp.WriteAsync("salam mmdd");
            await Response.WriteAsync("ok broo");
            return Ok("worked bro");
        }
    }
}
