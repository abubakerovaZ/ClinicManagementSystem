using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using projektServer.Models.AdminModels.DTO;
using projektServer.Services;

namespace projektServer.Controllers
{
    [Route("api/[controller]")]
    [EnableCors("CorsPolicy")]
    [ApiController]
    public class PatientAttendanceController : ControllerBase
    {
        private readonly PatientAttendanceService _service;

        public PatientAttendanceController(PatientAttendanceService service)
        {
            _service = service;
        }


        [HttpGet("all")]
        public async Task<ActionResult<List<PatientDTO>>> GetAllPatients()
        {
            return await _service.GetAllPatientsAsync();
        }

        [HttpGet("clinic")]
        public async Task<ActionResult<List<PatientAttendanceDTO>>> GetPatientsInClinic()
        {
            return await _service.GetPatientsInClinicAsync();
        }

        [HttpPost("arrival")]
        public async Task<IActionResult> MarkArrival([FromBody] PatientAttendanceDTO dto)
        {
            if (dto == null)
            {
                return BadRequest("The dto field is required.");
            }

            await _service.MarkArrivalAsync(dto);
            return NoContent();
        }

        [HttpPost("{id}/departure")]
        public async Task<IActionResult> MarkDeparture(int id)
        {
            var success = await _service.MarkDepartureAsync(id);
            if (!success)
            {
                return NotFound();
            }

            return NoContent();
        }


        [HttpGet("GetStatus/{patientId}")]
        public async Task<IActionResult> GetStatus(int patientId)
        {
            try
            {
                var message = await _service.GetPAtientClinicStatus(patientId);
                return Ok(new { status = message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { error = "An error occurred while fetching patient status.", details = ex.Message });
            }
        }
    }
}
