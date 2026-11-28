// using 

using Microsoft.EntityFrameworkCore;
using Shop.Domain.Repositories;

namespace Shop.Infrastructure.Persistence
{
    public class ProductContext :DbContext
    {
        public DbSet<ProductModel> Product { get; set; }
        public DbSet<ProductCategoryModel> ProductCategories { get; set; }

        public ProductContext(DbContextOptions options) : base(options)
        {
        }
    }
}
