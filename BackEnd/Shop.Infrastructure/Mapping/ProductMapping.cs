using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Shop.Domain.Repositories;

namespace Shop.Infrastructure.Mapping
{
    internal class ProductMapping : IEntityTypeConfiguration<ProductModel>
    {
        public void Configure(EntityTypeBuilder<ProductModel> builder)
        {
            // builder.Property(x => x.Category);
            builder.Property(x => x.ProductName).HasMaxLength(255);
            builder.HasOne(x => x.Category).WithMany(c => c.Products).HasForeignKey(p => p.CategoryId);
        }
    }
}
