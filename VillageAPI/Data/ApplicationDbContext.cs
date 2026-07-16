using Microsoft.EntityFrameworkCore;
using VillageAPI.Models;
namespace VillageAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
    {           
    }
    public DbSet<Villa> Villas { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Villa>().HasData(
                new Villa
                {
                    Id = 1,
                    Name = "Royal Villa",
                    Details = "This is the Royal Villa",
                    ImageUrl = "https://dotnetmastery.com/bluevillaimages/villa3.jpg",
                    Occupancy = 4,
                    Rate = 200,
                    Sqft = 550,
                    Amenity = "",
                    //CreatedDate = DateTime.Now
                    CreatedDate = new DateTime(2026, 06, 20)
                },
                new Villa
                {
                    Id = 2,
                    Name = "Premium Pool Villa",
                    Details = "This is the Premium Pool Villa",
                    ImageUrl = "https://dotnetmastery.com/bluevillaimages/villa1.jpg",
                    Occupancy = 5,
                    Rate = 300,
                    Sqft = 550,
                    Amenity = "",
                    //CreatedDate = DateTime.Now
                    CreatedDate = new DateTime(2026, 06, 20)
                },
                 new Villa
                 {
                     Id = 3,
                     Name = "Diamond Pool Villa",
                     Details = "This is the Diamond Pool Villa",
                     ImageUrl = "https://dotnetmastery.com/bluevillaimages/villa4.jpg",
                     Occupancy = 6,
                     Rate = 700,
                     Sqft = 550,
                     Amenity = "",
                     // CreatedDate = DateTime.Now
                     CreatedDate = new DateTime(2026, 06, 20)
                 },
                  new Villa
                  {
                      Id = 4,
                      Name = "Diamond Villa",
                      Details = "This is the Diamond Pool Villa",
                      ImageUrl = "https://dotnetmastery.com/bluevillaimages/villa1.jpg",
                      Occupancy = 7,
                      Rate = 600,
                      Sqft = 450,
                      Amenity = "",
                      //CreatedDate = DateTime.Now
                      CreatedDate = new DateTime(2026, 06, 20)
                  });
        }
    }
}