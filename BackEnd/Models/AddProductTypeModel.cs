using Microsoft.EntityFrameworkCore;
using shoping.Interfaces;
using System.Text.Json.Nodes;

namespace shoping.Models
{
    
    public class AddProductCategoryModel
    {
        // public List<string> Categories { get; set; }


        
        public int Id { get; set; }
        public string CategoryName { get; set ; } // like mobile 
        public string CategoryProps { get; set; } // for mobile color hard camera && ...
    }
}
