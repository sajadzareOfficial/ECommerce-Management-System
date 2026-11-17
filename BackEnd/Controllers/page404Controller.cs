using Microsoft.AspNetCore.Mvc;

namespace shoping
{
    [ApiController]
    public class page404Controller : Controller
    {
        [Route("/*")]
        public async void Get()
        {
            await Response.WriteAsync("the page is not Found");
            var data = StatusCode(404);
            
            // return data;
        }
    }
};

