using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class TodosController : ControllerBase
{
    private static List<Todo> _todos = new();

    // GET
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(_todos);
    }

    // POST
    [HttpPost]
    public IActionResult Post([FromBody] Todo todo)
    {
        if (string.IsNullOrWhiteSpace(todo.Title))
            return BadRequest("Title is required");

        todo.Id = Guid.NewGuid();
        _todos.Add(todo);

        return Created("", todo);
    }

    // PUT
    [HttpPut("{id}")]
    public IActionResult Put(Guid id, [FromBody] Todo updated)
    {
        var todo = _todos.FirstOrDefault(t => t.Id == id);
        if (todo == null) return NotFound();

        todo.Title = updated.Title;
        todo.Completed = updated.Completed;

        return Ok(todo);
    }

    // DELETE
    [HttpDelete("{id}")]
    public IActionResult Delete(Guid id)
    {
        var todo = _todos.FirstOrDefault(t => t.Id == id);
        if (todo == null) return NotFound();

        _todos.Remove(todo);
        return NoContent();
    }
}