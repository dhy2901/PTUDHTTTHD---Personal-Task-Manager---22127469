using Microsoft.EntityFrameworkCore;
using TaskApi.Data;
using TaskApi.Models;
using System.Linq.Expressions;
using Task = TaskApi.Models.Task;

namespace TaskApi.Repositories;

public class TaskRepository : ITaskRepository
{
    private readonly AppDbContext _db;

    public TaskRepository(AppDbContext db) => _db = db;

    public async System.Threading.Tasks.Task<Task?> GetByIdAsync(int id) =>
        await _db.Tasks
            .AsNoTracking()
            .FirstOrDefaultAsync(t => t.Id == id);

    public async System.Threading.Tasks.Task<Task?> GetByIdForUpdateAsync(int id) =>
        await _db.Tasks
            .FirstOrDefaultAsync(t => t.Id == id);

    public async System.Threading.Tasks.Task<IReadOnlyList<Task>> ListAsync(Expression<Func<Task, bool>>? predicate = null)
    {
        IQueryable<Task> query = _db.Tasks.AsNoTracking();

        if (predicate != null)
            query = query.Where(predicate);

        return await query
            .OrderByDescending(t => t.CreatedAt)
            .ToListAsync();
    }

    public async System.Threading.Tasks.Task<IReadOnlyList<Task>> GetByStatusAsync(string? status)
    {
        IQueryable<Task> query = _db.Tasks.AsNoTracking();

        if (!string.IsNullOrWhiteSpace(status))
        {
            query = query.Where(t => t.Status == status);
        }

        return await query
            .OrderByDescending(t => t.CreatedAt)
            .ToListAsync();
    }

    public async System.Threading.Tasks.Task AddAsync(Task entity) =>
        await _db.Tasks.AddAsync(entity);

    public void Update(Task entity) =>
        _db.Tasks.Update(entity);

    public void Remove(Task entity) =>
        _db.Tasks.Remove(entity);

    public System.Threading.Tasks.Task<int> SaveChangesAsync() =>
        _db.SaveChangesAsync();
}

