using System.Collections.Generic;

namespace Shop.Domain.Repositories
{
    public class ProductCategoryModel
    {
        public int Id { get; set; }
        public string CategoryName { get; set; }
        public bool IsRemoved { get; set; }
        public List<ProductModel> Products { get; set; }

        public ProductCategoryModel(string categoryName)
        {
            CategoryName = categoryName;
            
        }

        public void Edit(string category)
        {
            CategoryName = category;
        }

        public void Remove()
        {
            IsRemoved=true;
        }
    }
}