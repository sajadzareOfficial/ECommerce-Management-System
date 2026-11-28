using System;
using System.Collections.Generic;
using System.Text;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Shop.Infrastructure.Persistence;

namespace Shop.Infrastructure
{
    public static class DBConfigurations
    {
        public static IServiceCollection DBConfiguration(this IServiceCollection builder, IConfiguration configuration)
        {
         return builder.AddDbContext<ProductContext>(x => x.UseSqlServer(configuration.GetConnectionString("SjShop")));
        }
    }
}
