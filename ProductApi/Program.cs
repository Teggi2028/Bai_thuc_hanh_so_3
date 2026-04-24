using Microsoft.EntityFrameworkCore;
using ProductApi.Data;

var builder = WebApplication.CreateBuilder(args);

// =============================================
// 1. ĐĂNG KÝ SERVICES
// =============================================

// Đăng ký Controllers
builder.Services.AddControllers();

// Đăng ký Swagger/OpenAPI để test API trực tiếp trên browser
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();


// =============================================
// 2. CẤU HÌNH DATABASE (Entity Framework Core)
// Đọc connection string từ appsettings.json
// =============================================
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

// =============================================
// 3. CẤU HÌNH CORS
// Cho phép Frontend (HTML/JS) gọi API từ origin khác
// =============================================
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy
            .AllowAnyOrigin()   // Cho phép mọi domain (dev only!)
            .AllowAnyMethod()   // Cho phép GET, POST, PUT, DELETE...
            .AllowAnyHeader();  // Cho phép mọi header
    });
});

var app = builder.Build();

// =============================================
// 4. CẤU HÌNH MIDDLEWARE PIPELINE
// =============================================

// Swagger chỉ dùng trong môi trường Development
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Product API v1");
        c.RoutePrefix = "swagger"; // Truy cập tại: http://localhost:5000/swagger
    });
}

// Áp dụng CORS policy (phải đặt trước UseAuthorization)
app.UseCors("AllowAll");

app.UseAuthorization();

// Map các controller routes
app.MapControllers();

// =============================================
// 5. TỰ ĐỘNG TẠO/CẬP NHẬT DATABASE KHI START
// =============================================
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.Migrate(); // Chạy migration tự động
}

app.Run();
