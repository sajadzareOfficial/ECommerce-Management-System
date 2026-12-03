// using 

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Shop.Domain.Repositories;

namespace Shop.Infrastructure.Persistence
{
    public class ProductContext : DbContext
    {
        public DbSet<ProductModel> Product { get; set; }
        public DbSet<ProductCategoryModel> ProductCategories { get; set; }

        public ProductContext(DbContextOptions options) : base(options)
        {
        }


        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // base.OnModelCreating(modelBuilder);

            modelBuilder.ApplyConfigurationsFromAssembly(typeof(ProductContext).Assembly);
        }
    }
}
