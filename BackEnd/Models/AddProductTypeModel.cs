using Microsoft.EntityFrameworkCore;
using shoping.Interfaces;
using System.Text.Json.Nodes;

namespace shoping.Models
{
    
    public class AddProductTypeModel : IProductCategory
    {
        // public List<string> Categories { get; set; }


        
        public int Id { get; set; }

        public string ProductCategoryName { get; set ; }
        public string ProductCategoryItems { get; set; }
    }
}
