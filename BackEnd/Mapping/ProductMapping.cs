using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using shoping.Models;

namespace shoping.Mapping
{
    public class ProductMapping:IEntityTypeConfiguration<ProductsModel>
    {
        public void Configure(EntityTypeBuilder<ProductsModel> builder)
        {
            builder.ToTable("ProductItem");
            builder.HasKey(x=>x.Id);
            builder.Property(x => x).IsRequired(true);
        }
    }
}
