using System;
using System.Collections.Generic;
using System.Text;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Shop.Infrastructure.Persistence;

namespace Shop.Infrastructure
{
    public static class DbConfigurations
    {
        public static IServiceCollection DbConfiguration(this IServiceCollection builder, IConfiguration configuration)
        {
         return builder.AddDbContext<ProductContext>(x => x.UseSqlServer(configuration.GetConnectionString("SjShop")));
        }
    }
}
