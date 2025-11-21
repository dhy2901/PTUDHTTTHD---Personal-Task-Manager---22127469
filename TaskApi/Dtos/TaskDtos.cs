namespace TaskApi.Dtos;

public record TaskDto(int Id, string Name, DateTime DueDate, string Status, DateTime CreatedAt);

public class CreateTaskDto
{
    public string Name { get; set; } = default!;
    public DateTime DueDate { get; set; }
}

public class UpdateTaskDto
{
    public string? Name { get; set; }
    public DateTime? DueDate { get; set; }
    public string? Status { get; set; }
}

