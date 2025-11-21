using Microsoft.EntityFrameworkCore;
using TaskApi.Models;
using Task = TaskApi.Models.Task;

namespace TaskApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<Task> Tasks => Set<Task>();
}