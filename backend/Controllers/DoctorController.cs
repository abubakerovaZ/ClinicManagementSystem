using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using projektServer.Interfaces;
using projektServer.Models.DoctorModels;
using projektServer.Models.DoctorModels.DTO;
using Microsoft.EntityFrameworkCore;

namespace projektServer.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [EnableCors("CorsPolicy")]
    public class DoctorController : ControllerBase
    {

        private readonly IDoctorService _doctorService;

        public DoctorController(IDoctorService doctorService)
        {
            _doctorService = doctorService;
        }


        [HttpGet("GetPatientFullName/{id}")]
        public async Task<ActionResult<string>> GetPatientFullName(int id)
        {
            try
            {
                var fullName = await _doctorService.GetPatientFullNameAsync(id);
                return Ok(fullName);
            }
            catch (Exception ex)
            {
                return NotFound(ex.Message);
            }
        }

        [HttpGet("GetDoctorFullName/{id}")]
        public async Task<ActionResult<string>> GetDoctorFullName(int id)
        {
            try
            {
                var fullName = await _doctorService.GetDoctorFullNameAsync(id);
                return Ok(fullName);
            }
            catch (Exception ex)
            {
                return NotFound(ex.Message);
            }
        }


        [HttpPost("CreatePerformedProcedure")]
        public async Task<IActionResult> CreatePerformedProcedure([FromBody] PerformedProcedureDto performedProcedureDto)
        {
            try
            {
                await _doctorService.CreatePerformedProcedureAsync(performedProcedureDto);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpPost("CreateConsultation")]
        public async Task<IActionResult> CreateConsultation([FromBody] ConsultationRecordDto consultationDto)
        {
            if (consultationDto == null)
            {
                return BadRequest("ConsultationRecordDto is null.");
            }

            var consultationRecord = new ConsultationRecord
            {
                DoctorId = consultationDto.DoctorId,
                PatientId = consultationDto.PatientId,
                ConsultDate = consultationDto.ConsultDate,
                ConsultFirstDate = consultationDto.ConsultFirstDate,
                Complaints = consultationDto.Complaints,
                Inspections = consultationDto.Inspections,
                Diagnosis = consultationDto.Diagnosis
            };

            var createdConsultation = await _doctorService.CreateConsultationRecordAsync(consultationRecord);

            if (consultationDto.TreatmentServices != null)
            {
                foreach (var serviceDto in consultationDto.TreatmentServices)
                {
                    var treatmentService = new TreatmentService
                    {
                        ConsultationId = createdConsultation.Id,
                        ServiceId = serviceDto.ServiceId,
                        Dosage = serviceDto.Dosage,
                        Frequency = serviceDto.Frequency,
                        Duration = serviceDto.Duration,
                        Notes = serviceDto.Notes,
                        Points = serviceDto.Points,
                        Color = serviceDto.Color
                    };
                    await _doctorService.CreateTreatmentServiceAsync(treatmentService);
                }
            }

            return Ok(new { TreatmId = createdConsultation.Id });
        }

        [HttpGet("GetProtocolsByPatientId/{patientId}")]
        public async Task<ActionResult<List<ConsultationRecordDto>>> GetProtocolsByPatientId(int patientId)
        {
            try
            {
                var protocols = await _doctorService.GetProtocolsByPatientIdAsync(patientId);
                return Ok(protocols);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }




    }
}
