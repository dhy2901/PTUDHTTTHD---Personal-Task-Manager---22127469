using TaskApi.Models;
using Task = TaskApi.Models.Task;

namespace TaskApi.Repositories;

public interface ITaskRepository : IRepository<Task>
{
    System.Threading.Tasks.Task<IReadOnlyList<Task>> GetByStatusAsync(string? status);
    System.Threading.Tasks.Task<Task?> GetByIdForUpdateAsync(int id);
}

