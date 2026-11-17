using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;

namespace shoping.Controllers
{
    [ApiController]
    [Route("/login")]
    public class LoginController :Controller
    {
        private readonly ShopingContext _context;
        public LoginController(ShopingContext context)
        {
            _context = context;
        }

        [HttpPost("")]
        public async Task<IActionResult> Post([FromBody] UserModel data)
        {
            var result = _context.User.FirstOrDefault(user => user.Name == data.Name
                                                              &&user.Email==data.Email&&
                                                              user.Password==data.Password);
            Console.WriteLine("the result is "+result);
            if (result!=null)
            {
                return StatusCode(200);
            }
            return StatusCode(400);
        }

    }
}
