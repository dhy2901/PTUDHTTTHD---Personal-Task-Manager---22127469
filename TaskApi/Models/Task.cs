namespace TaskApi.Models;

public class Task
{
    public int Id { get; set; }
    public string Name { get; set; } = default!;
    public DateTime DueDate { get; set; }
    public string Status { get; set; } = "Đang làm"; // Mặc định: "Đang làm"
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

