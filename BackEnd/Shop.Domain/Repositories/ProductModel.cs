using System;
using System.Collections.Generic;
using System.Security.AccessControl;

namespace Shop.Domain.Repositories
{
    public class ProductModel
    {
        public int Id { get; set; }

        public bool IsRemoved { get; set; }
        public string ProductName { get; set; }
        public string ProductDescription { get; set; }
        public DateTime CreationTime { get; set; }
        public int CategoryId { get; set; }
        public ProductCategoryModel? Category { get; set; }

        public ProductModel(string productName, string productDescription)
        {
            ProductName = productName;
            ProductDescription = productDescription;
            CreationTime = DateTime.Now;
        }

        public void Create(string name,string description )
        {
            ProductName = name;
            ProductDescription = description;
            CreationTime = DateTime.Now;
        }

        public void Update(string name, string description)
        {
            ProductName = name;
            ProductDescription = description;
        }

        public void Remove()
        {
            IsRemoved = true;
        }

        public void Restore()
        {
            IsRemoved= false;
        }

        public bool isDataTrue()
        {
            if ((string) ProductName != "" && (string) ProductDescription != ""  )
            {
                return true;
            }
            return false;
        }

    }
    
}