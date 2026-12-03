using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Shop.Domain.Repositories;
using Shop.Infrastructure.Persistence;

namespace Shop.Infrastructure.Mapping
{
    internal class CategoryMapping :IEntityTypeConfiguration<ProductCategoryModel>
    {
        

        public void Configure(EntityTypeBuilder<ProductCategoryModel> builder)
        {
            builder.Property(x => x.CategoryName).IsRequired();
            builder.Property(x => x.CategoryName).HasMaxLength(255);
        }
    }
}
