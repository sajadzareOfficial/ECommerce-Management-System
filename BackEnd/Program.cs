using Microsoft.AspNetCore;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using shoping;
using System.Text.Json.Nodes;
// using shoping.Migrations;
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.ShopingConfiguration(builder.Configuration);
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactPolicy", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});


var app = builder.Build();

app.UseRouting();

app.UseCors("ReactPolicy");

app.UseAuthorization();

app.MapControllers();
app.Run();