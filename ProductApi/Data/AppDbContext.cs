using Microsoft.EntityFrameworkCore;
using ProductApi.Models;

namespace ProductApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    // DbSet đại diện cho bảng Products trong database
    public DbSet<Product> Products { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Cấu hình kiểu dữ liệu cho cột Price
        modelBuilder.Entity<Product>()
            .Property(p => p.Price)
            .HasColumnType("decimal(18,2)");

        // Seed data mẫu khi tạo database lần đầu
        modelBuilder.Entity<Product>().HasData(
            new Product
            {
                Id = 1,
                Name = "Laptop Dell XPS 15",
                Description = "Laptop cao cấp cho lập trình viên, Core i7, RAM 16GB",
                Price = 35000000,
                Quantity = 10,
                CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc)
            },
            new Product
            {
                Id = 2,
                Name = "iPhone 15 Pro",
                Description = "Điện thoại Apple mới nhất, chip A17 Pro, camera 48MP",
                Price = 29000000,
                Quantity = 25,
                CreatedAt = new DateTime(2024, 1, 2, 0, 0, 0, DateTimeKind.Utc)
            },
            new Product
            {
                Id = 3,
                Name = "Tai nghe Sony WH-1000XM5",
                Description = "Tai nghe chống ồn cao cấp, âm thanh Hi-Res",
                Price = 8500000,
                Quantity = 50,
                CreatedAt = new DateTime(2024, 1, 3, 0, 0, 0, DateTimeKind.Utc)
            }
        );
    }
}
