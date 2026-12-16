using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using projektServer.Models;
using projektServer.Models.Context;

namespace projektServer.Controllers
{
    [Route("api/[controller]")]
    [EnableCors("CorsPolicy")]
    [ApiController]
    public class AdminController : ControllerBase
    {
        private readonly PrimeContext _primeContext;

        public AdminController(PrimeContext primeContext)
        {
            _primeContext = primeContext;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Movie>>> GetMovies()
        {
            if (_primeContext.Movies == null)
            {
                return NotFound();
            }
            return await _primeContext.Movies.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Movie>> GetMovie(int id)
        {
            if (_primeContext.Movies == null)
            {
                return NotFound();
            }
            var movie = await _primeContext.Movies.FindAsync(id);
            if (movie is null)
            {
                return NotFound();
            }

            return movie;
        }

        [HttpPost]
        public async Task<ActionResult<Movie>> PostMovie(Movie movie)
        {
            _primeContext.Movies.Add(movie);
            await _primeContext.SaveChangesAsync();
            return CreatedAtAction(nameof(GetMovie), new { id = movie.Id }, movie);
        }


        [HttpPut]
        public async Task<ActionResult<Movie>> PutMovie(int id, Movie movie)
        {
            if (id != movie.Id)
            {
                return BadRequest();
            }
            _primeContext.Entry(movie).State = EntityState.Modified;
            try
            {
                await _primeContext.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!MovieExists(id)) { return NotFound(); }
                else { throw; }
            }
            return NoContent();

        }

        private bool MovieExists(long id)
        {
            return (_primeContext.Movies?.Any(movie => movie.Id == id)).GetValueOrDefault();

        }


        [HttpDelete]
        public async Task<ActionResult<Movie>> DeleteMovie(int id)
        {
            if (_primeContext.Movies == null)
            {
                return NotFound();
            }
            var movie = await _primeContext.Movies.FindAsync(id);
            if (movie is null)
            {
                return NotFound();
            }
            _primeContext.Movies.Remove(movie);
            await _primeContext.SaveChangesAsync();

            return NoContent();
        }

        // попробуем связать с клиентом

        [HttpPost]
        [Route("Registration")]
        public string Registration(Employee employee)
        {
            string msg = string.Empty;
            try
            {
                _primeContext.Employees.Add(employee);
                _primeContext.SaveChanges();
                return "User created successfully";
            }
            catch
            {
                return "errorZ";
            }
        }


        





    }
}
