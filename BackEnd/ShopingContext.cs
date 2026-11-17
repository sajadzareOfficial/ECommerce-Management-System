using Microsoft.EntityFrameworkCore;
using shoping.Models;

namespace shoping
{
    public class ShopingContext:DbContext
    {
        public DbSet<UserModel> User { get; set; }
        public DbSet<AddProductTypeModel> Products { get; set; }
       
        public ShopingContext(DbContextOptions<ShopingContext> options) : base(options)
        {
        }

    }
}
