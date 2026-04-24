using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProductApi.Data;
using ProductApi.Models;

namespace ProductApi.Controllers;

[ApiController]
[Route("api/[controller]")]  // Route: /api/products
public class ProductsController : ControllerBase
{
    private readonly AppDbContext _context;

    // Dependency Injection: inject DbContext vào controller
    public ProductsController(AppDbContext context)
    {
        _context = context;
    }

    // =============================================
    // GET /api/products
    // Lấy toàn bộ danh sách sản phẩm
    // =============================================
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Product>>> GetProducts()
    {
        var products = await _context.Products
            .OrderByDescending(p => p.CreatedAt)
            .ToListAsync();

        return Ok(products);  // 200 OK
    }

    // =============================================
    // GET /api/products/{id}
    // Lấy sản phẩm theo ID
    // =============================================
    [HttpGet("{id}")]
    public async Task<ActionResult<Product>> GetProduct(int id)
    {
        var product = await _context.Products.FindAsync(id);

        if (product == null)
        {
            return NotFound(new { message = $"Không tìm thấy sản phẩm với ID = {id}" }); // 404 Not Found
        }

        return Ok(product);  // 200 OK
    }

    // =============================================
    // POST /api/products
    // Tạo sản phẩm mới
    // Body: { name, description, price, quantity }
    // =============================================
    [HttpPost]
    public async Task<ActionResult<Product>> CreateProduct([FromBody] Product product)
    {
        // Validation: kiểm tra dữ liệu đầu vào
        if (string.IsNullOrWhiteSpace(product.Name))
        {
            return BadRequest(new { message = "Tên sản phẩm không được để trống" }); // 400 Bad Request
        }

        if (product.Price <= 0)
        {
            return BadRequest(new { message = "Giá sản phẩm phải lớn hơn 0" });
        }

        // Đặt thời gian tạo
        product.CreatedAt = DateTime.UtcNow;

        _context.Products.Add(product);
        await _context.SaveChangesAsync();

        // 201 Created + trả về URL của resource vừa tạo
        return CreatedAtAction(nameof(GetProduct), new { id = product.Id }, product);
    }

    // =============================================
    // PUT /api/products/{id}
    // Cập nhật sản phẩm
    // Body: { id, name, description, price, quantity }
    // =============================================
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateProduct(int id, [FromBody] Product product)
    {
        // ID trong URL phải khớp với ID trong body
        if (id != product.Id)
        {
            return BadRequest(new { message = "ID không khớp" });
        }

        var existingProduct = await _context.Products.FindAsync(id);
        if (existingProduct == null)
        {
            return NotFound(new { message = $"Không tìm thấy sản phẩm với ID = {id}" });
        }

        // Cập nhật các field
        existingProduct.Name = product.Name;
        existingProduct.Description = product.Description;
        existingProduct.Price = product.Price;
        existingProduct.Quantity = product.Quantity;

        await _context.SaveChangesAsync();

        return NoContent();  // 204 No Content (cập nhật thành công, không cần trả body)
    }

    // =============================================
    // DELETE /api/products/{id}
    // Xóa sản phẩm
    // =============================================
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteProduct(int id)
    {
        var product = await _context.Products.FindAsync(id);

        if (product == null)
        {
            return NotFound(new { message = $"Không tìm thấy sản phẩm với ID = {id}" });
        }

        _context.Products.Remove(product);
        await _context.SaveChangesAsync();

        return NoContent();  // 204 No Content (xóa thành công)
    }
}
