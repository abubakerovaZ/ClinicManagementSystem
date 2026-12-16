using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using projektServer.Interfaces;
using projektServer.Models;
using projektServer.Models.AdminModels.DTO;
using projektServer.Models.Context;
using projektServer.Models.DoctorModels.DTO;
using projektServer.Services;
using projektServer.Models.DoctorModels;
using Microsoft.EntityFrameworkCore;

namespace projektServer.Controllers
{
    [Route("api/[controller]")]
    [EnableCors("CorsPolicy")]
    [ApiController]
    public class AdminsController : ControllerBase
    {
        private readonly IAdminService _adminService;

        public AdminsController(IAdminService adminService)
        {
            _adminService = adminService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> RegisterUser(UserRegisterDto userDto)
        {
            if (ModelState.IsValid)
            {
                var result = await _adminService.RegisterUserAsync(userDto);
                if (result)
                {
                    return Ok("User registered successfully");
                }
                else
                {
                    return BadRequest("Failed to register user");
                }
            }
            else
            {
                return BadRequest(ModelState);
            }
        }

        [HttpGet("getUserForUpdate/{userId}")]
        public async Task<IActionResult> GetUserForUpdate(int userId)
        {
            var user = await _adminService.GetUserForUpdateAsync(userId);
            if (user != null)
            {
                return Ok(user); // Возвращаем объект пользователя для редактирования
            }
            else
            {
                return NotFound("User not found"); // Если пользователь не найден, возвращаем ошибку 404
            }
        }

        [HttpPut("updateUser/{userId}")]
        public async Task<IActionResult> UpdateUser(int userId, UserUpdateDto userDto)
        {
            if (ModelState.IsValid)
            {
                var result = await _adminService.UpdateUserAsync(userId, userDto);
                if (result)
                {
                    return Ok("User updated successfully");
                }
                else
                {
                    return BadRequest("Failed to update user");
                }
            }
            else
            {
                return BadRequest(ModelState);
            }
        }

        






        [HttpPost("createPatientCard")]
        public async Task<IActionResult> CreatePatientCard([FromBody] PatientCardDto patientCardDto)
        {
            if (ModelState.IsValid)
            {
                var result = await _adminService.CreatePatientCardAsync(patientCardDto);
                if (result)
                {
                    return Ok("Patient card created successfully");
                }
                else
                {
                    return BadRequest("Failed to create patient card");
                }
            }
            else
            {
                return BadRequest(ModelState);
            }
        }

        [HttpGet("getPatientInfo/{patientId}")]
        public async Task<IActionResult> GetPatientCard(int patientId)
        {
            var patientCard = await _adminService.GetPatientCardAsync(patientId);
            if (patientCard != null)
            {
                return Ok(patientCard);
            }
            else
            {
                return NotFound("Patient card not found");
            }
        }

        [HttpGet("GetAllPatients")]
        public async Task<ActionResult<List<PatientCardDto>>> GetAllPatients()
        {
            var patients = await _adminService.GetAllPatientsAsync();
            var patientDtos = patients.Select(p => new PatientCardDto
            {
                PatientID = p.PatientID,
                FirstName = p.FirstName,
                LastName = p.LastName,
                MiddleName = p.MiddleName,
                DateOfBirth = p.DateOfBirth,
                Address = p.Address,
                PhoneNum = p.PhoneNum,
                PhoneNumDop = p.PhoneNumDop,
                PhoneNumDopOwner = p.PhoneNumDopOwner,
                Gender = p.Gender,
                Population = p.Population,
                DeseaseDop = p.DeseaseDop,
                IsActive = p.IsActive,
                CreatedOn = p.CreatedOn
            }).ToList();

            return Ok(patientDtos);
        }

        [HttpGet("GetOnePatient/{id}")]
        public async Task<ActionResult<PatientCardDto>> GetPatient(int id)
        {
            var patient = await _adminService.GetPatientCardAsync(id);

            return Ok(patient);
        }





        [HttpPost("BlacklistPatient")]
        public async Task<ActionResult> BlacklistPatient(int patientId)
        {
            var patient = await _adminService.GetPatientByIdAsync(patientId);
            if (patient == null)
            {
                return NotFound("Пациент не найден");
            }
            patient.IsActive = false;
            await _adminService.UpdatePatientAsync(patient);
            return Ok("Пациент добавлен в черный список");
        }


        [HttpPut("updatePatientInfo/{patientId}")]
        public async Task<IActionResult> UpdatePatientCard(int patientId, [FromBody] PatientCardDto patientCardDto)
        {
            if (ModelState.IsValid)
            {
                var result = await _adminService.UpdatePatientCardAsync(patientId, patientCardDto);
                if (result)
                {
                    return Ok("Patient card updated successfully");
                }
                else
                {
                    return BadRequest("Failed to update patient card");
                }
            }
            else
            {
                return BadRequest(ModelState);
            }
        }

        /// <summary>
        /// ACTIONS WITH SERVICES
        /// </summary>
        /// <param name="localServiceDto"></param>
        /// <returns></returns>



        [HttpPost("createService")]
        public async Task<IActionResult> CreateService([FromBody] LocalServiceDto localServiceDto)
        {
            if (ModelState.IsValid)
            {
                var result = await _adminService.CreateServiceAsync(localServiceDto);
                if (result)
                {
                    return Ok("Service created successfully");
                }
                else
                {
                    return BadRequest("Service with the same name already exists");
                }
            }
            else
            {
                return BadRequest(ModelState);
            }
        }

        [HttpGet("getService/{serviceId}")]
        public async Task<IActionResult> GetServiceById(int serviceId)
        {
            var service = await _adminService.GetServiceByIdAsync(serviceId);
            if (service != null)
            {
                return Ok(service);
            }
            else
            {
                return NotFound("Service not found");
            }
        }

        [HttpGet("getAllServices")]
        public async Task<IActionResult> GetAllServices()
        {
            var services = await _adminService.GetAllServicesAsync();
            return Ok(services);
        }

        [HttpPut("updateService/{serviceId}")]
        public async Task<IActionResult> UpdateService(int serviceId, [FromBody] LocalServiceDto localServiceDto)
        {
            if (ModelState.IsValid)
            {
                var result = await _adminService.UpdateServiceAsync(serviceId, localServiceDto);
                if (result)
                {
                    return Ok("Service updated successfully");
                }
                else
                {
                    return BadRequest("Service with the same name already exists or update failed");
                }
            }
            else
            {
                return BadRequest(ModelState);
            }
        }





        [HttpPost("add-work-schedules")]
        public async Task<IActionResult> AddWorkSchedules([FromBody] List<WorkScheduleDto> workSchedules)
        {
            var result = await _adminService.AddWorkSchedulesAsync(workSchedules);
            if (result)
            {
                return Ok();
            }
            else
            {
                return BadRequest("Error adding work schedules.");
            }
        }


        ///////////////////////////////////////////////////////////////////////
        [HttpPost("CreateRecord")]
        public async Task<IActionResult> CreateRecord([FromBody] RecordDto recordDto)
        {
            if (recordDto == null)
            {
                return BadRequest("RecordDto is null");
            }

            await _adminService.CreateRecordAsync(recordDto);
            return Ok("Record created successfully");
        }


        [HttpGet("GetRecordsByDoctorId/{doctorId}")]
        public async Task<IActionResult> GetRecordsByDoctorId(int doctorId)
        {
            var records = await _adminService.GetRecordsByDoctorIdAsync(doctorId);
            if (records == null)
            {
                return NotFound();
            }

            return Ok(records);
        }

        [HttpGet("GetRecordsByPatientId/{patientId}")]
        public async Task<IActionResult> GetRecordsByPatientId(int patientId)
        {
            var records = await _adminService.GetRecordsByPatientIdAsync(patientId);
            if (records == null)
            {
                return NotFound();
            }

            return Ok(records);
        }

        [HttpGet("GetPerformedProceduresByPatientId/{patientId}")]
        public async Task<ActionResult<List<PerformedProcedureDto2>>> GetPerformedProceduresByPatientId(int patientId)
        {
            var performedProcedures = await _adminService.GetPerformedProceduresByPatientIdAsync(patientId);

            var performedProcedureDtos = performedProcedures
                .OrderByDescending(p => p.PerformedDate) // Sort by PerformedDate in descending order
                .Select(p => new PerformedProcedureDto2
                {
                    Id = p.Id,
                    DoctorId = p.DoctorId,
                    PatientId = p.PatientId,
                    ServiceId = p.ServiceId,
                    ServicePrice = p.ServicePrice,
                    Quantity = p.Quantity,
                    Notes = p.Notes,
                    Status = p.Status,
                    PerformedDate = p.PerformedDate,
                    PerformedTime = p.PerformedTime,
                    DoctorName = $"{p.Doctor.FirstName} {p.Doctor.LastName}",
                    ServiceName = p.Service.ServiceName,
                    PatientName = $"{p.Patient.FirstName} {p.Patient.LastName}"
                })
                .ToList();

            return Ok(performedProcedureDtos);
        }

        [HttpGet("records")]
        public async Task<ActionResult<IEnumerable<RecordDTO>>> GetRecords()
        {
            var records = await _adminService.GetRecordsAsync();
            return Ok(records);
        }

        [HttpPost("postRecords")]
        public async Task<ActionResult<RecordDTO>> CreateRecord([FromBody] RecordDTO recordDto)
        {
            if (recordDto == null)
            {
                return BadRequest();
            }

            var createdRecord = await _adminService.CreateRecordAsync(recordDto);

            return CreatedAtAction(nameof(GetRecords), new { id = createdRecord.RecordID }, createdRecord);
        }


        [HttpGet("records/doctor/{doctorId}")]
        public async Task<ActionResult<IEnumerable<RecordDTO>>> GetRecordsByDoctorId2(int doctorId)
        {
            var records = await _adminService.GetRecordsByDoctorIdAsync2(doctorId);
            return Ok(records);
        }

        [HttpDelete("DeleteRecord/{recordId}")]
        public async Task<IActionResult> DeleteRecord(int recordId)
        {
            var result = await _adminService.DeleteRecordAsync(recordId);
            if (!result)
            {
                return NotFound();
            }

            return NoContent();
        }

        [HttpPost]
        public async Task<ActionResult<PatientCard>> CreatePatient(PatientCardDto patientDto)
        {
            if (patientDto == null)
            {
                return BadRequest("Patient data is null");
            }

            var newPatient = new PatientCard
            {
                FirstName = patientDto.FirstName,
                LastName = patientDto.LastName,
                MiddleName = patientDto.MiddleName,
                DateOfBirth = patientDto.DateOfBirth,
                Address = patientDto.Address,
                PhoneNum = patientDto.PhoneNum,
                PhoneNumDop = patientDto.PhoneNumDop,
                PhoneNumDopOwner = patientDto.PhoneNumDopOwner,
                Gender = patientDto.Gender,
                Population = patientDto.Population,
                DeseaseDop = patientDto.DeseaseDop,
                IsActive = true, // Assuming new patients are active by default
                CreatedOn = DateTime.UtcNow
            };

            var createdPatient = await _adminService.CreatePatientAsync(newPatient);

            return CreatedAtAction(nameof(GetPatientById), new { id = createdPatient.PatientID }, createdPatient);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<PatientCard>> GetPatientById(int id)
        {
            var patient = await _adminService.GetPatientByIdAsync(id);

            if (patient == null)
            {
                return NotFound();
            }

            return patient;
        }




    }
}
