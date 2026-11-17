using Microsoft.EntityFrameworkCore;

namespace shoping
{
    public static class ShopingConfigurations
    {
        public static IServiceCollection ShopingConfiguration(this IServiceCollection builder, IConfiguration configuration)
        {
            return builder.AddDbContext<ShopingContext>(x=>x.UseSqlServer(configuration.GetConnectionString("shopProject"))); 
        }
    }
}
