using TaskApi.Dtos;
using TaskApi.Models;
using TaskApi.Repositories;
using Task = TaskApi.Models.Task;

namespace TaskApi.Services;

public class TaskService : ITaskService
{
    private readonly ITaskRepository _repo;

    public TaskService(ITaskRepository repo) => _repo = repo;

    public async Task<IEnumerable<TaskDto>> GetAllAsync(string? status = null)
    {
        IReadOnlyList<Task> list;

        if (string.IsNullOrWhiteSpace(status))
        {
            list = await _repo.ListAsync();
        }
        else
        {
            list = await _repo.GetByStatusAsync(status);
        }

        return list.Select(ToDto);
    }

    public async Task<TaskDto?> GetOneAsync(int id)
    {
        var task = await _repo.GetByIdAsync(id);
        return task is null ? null : ToDto(task);
    }

    public async Task<TaskDto> CreateAsync(CreateTaskDto input)
    {
        if (string.IsNullOrWhiteSpace(input.Name))
            throw new ArgumentException("Name is required");

        if (input.DueDate.Date < DateTime.Today)
            throw new ArgumentException("DueDate cannot be in the past");

        var entity = new Task
        {
            Name = input.Name.Trim(),
            DueDate = input.DueDate,
            Status = "Đang làm", // Mặc định
            CreatedAt = DateTime.UtcNow
        };

        await _repo.AddAsync(entity);
        await _repo.SaveChangesAsync();

        return ToDto(entity);
    }

    public async Task<bool> UpdateAsync(int id, UpdateTaskDto input)
    {
        var entity = await _repo.GetByIdForUpdateAsync(id);
        if (entity is null) return false;

        if (!string.IsNullOrWhiteSpace(input.Name))
            entity.Name = input.Name.Trim();

        if (input.DueDate.HasValue)
        {
            if (input.DueDate.Value.Date < DateTime.Today)
                throw new ArgumentException("DueDate cannot be in the past");
            entity.DueDate = input.DueDate.Value;
        }

        if (!string.IsNullOrWhiteSpace(input.Status))
        {
            if (input.Status != "Đang làm" && input.Status != "Hoàn thành")
                throw new ArgumentException("Status must be 'Đang làm' or 'Hoàn thành'");
            entity.Status = input.Status;
        }

        _repo.Update(entity);
        await _repo.SaveChangesAsync();

        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var entity = await _repo.GetByIdForUpdateAsync(id);
        if (entity is null) return false;

        _repo.Remove(entity);
        await _repo.SaveChangesAsync();

        return true;
    }

    private static TaskDto ToDto(Task t) =>
        new TaskDto(t.Id, t.Name, t.DueDate, t.Status, t.CreatedAt);
}

