using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace shoping.Migrations
{
    /// <inheritdoc />
    public partial class FixPRoductcategory : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "ProductCategoryName",
                table: "Products",
                newName: "CategoryProps");

            migrationBuilder.RenameColumn(
                name: "ProductCategoryItems",
                table: "Products",
                newName: "CategoryName");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "CategoryProps",
                table: "Products",
                newName: "ProductCategoryName");

            migrationBuilder.RenameColumn(
                name: "CategoryName",
                table: "Products",
                newName: "ProductCategoryItems");
        }
    }
}
