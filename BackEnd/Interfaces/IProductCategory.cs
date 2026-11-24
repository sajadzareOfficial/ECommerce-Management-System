using System.Text.Json.Nodes;
using Microsoft.Extensions.Configuration.Json;
namespace shoping.Interfaces
{
    public interface IProductCategory
    {
        // public List<string> Categories { get; set; } // a dropDown Items
        public int Id { get; set; }
        public string ProductCategoryName { set; get; }
        public string ProductCategoryProps { set; get; }// a var => Dropdown items 
    }
}
