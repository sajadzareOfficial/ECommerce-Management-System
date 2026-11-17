using System.Text.RegularExpressions;
namespace shoping
{
    public class UserModel
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Email { get; set; } 
        public string Password { get; set; }
        // string pattern = "^[a-zA-Z0-9_-]+\.(jpg|png|gif)$";
        // public string pattern { get; } = "^[a-zA-Z0-9_-]+\.(jpg|png|gif)$";
        public string? Avatar
        {
            get;

            set;
            
        } = "C:/Users/dark_lord/Desktop/FullStack__projects/ShopProject/FrontEnd/public/assets/icons/logo.png";

        public UserModel(string Name, string? Email, string Password,string? Avatar=null )
        {
           
            this.Name = Name;
            this.Email = Email;
            this.Password = Password;
            this.Avatar = Avatar;
        }
        
    }
    
}