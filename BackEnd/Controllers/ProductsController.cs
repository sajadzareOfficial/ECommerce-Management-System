using System.Buffers;
using Azure;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

// using shoping.Models.UserModel;
namespace shoping
{
    [ApiController]
    [Route("/Products")]
    public class ProductsController : Controller
    {
       private readonly ILogger <ProductsController> logger;
       private readonly ShopingContext _context;
       // private readonly IApplicationDbContext


       public ProductsController(ILogger<ProductsController> logger,ShopingContext context)
       {
           this.logger = logger;
           this._context = context;
       }

       [HttpGet("")]
        public  IActionResult Get( )
        {
            // Response.BodyWriter("kos is delishes"); 
            var Datas = _context.User.ToList();
            // var dataSorted = Datas.Find(item => item.Id == id);
            // await Response.WriteAsync("data is");
            // Console.WriteLine(typeof(StatusCodes) == typeof(Response.sta));
            // HttpContext.Response.Body.WriteByte(Convert.ToByte(Datas));   
            // Response.Body.
             // Response.WriteAsync($"data is ${dataSorted}");
            
            // return StatusCode(200,Datas) ;
            return new OkObjectResult(Datas);
        }

        [HttpPost("")]
        public IActionResult  Post([FromBody] UserModel item)
        {
            Console.WriteLine("postData is :\t" + item);

            _context.Add(item);
            _context.SaveChanges();

            return Ok(new
            {
                success = true,
                message = "Registration successful!"
            }); ;

        }
        
    }

    
    
}
