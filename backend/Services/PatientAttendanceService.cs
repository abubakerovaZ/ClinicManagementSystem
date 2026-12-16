using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using projektServer.Models;
using projektServer.Models.AdminModels;
using projektServer.Models.AdminModels.DTO;
using projektServer.Models.Context;

namespace projektServer.Services
{
   

    public class PatientAttendanceService
    {
        private readonly PrimeContext _primeContext;

        public PatientAttendanceService(PrimeContext primeContext)
        {
            _primeContext = primeContext;
        }

        public async Task<List<PatientDTO>> GetAllPatientsAsync()
        {
            return await _primeContext.PatientCards
                .Select(pc => new PatientDTO
                {
                    Id = pc.PatientID,
                    Name = pc.FirstName + " " + pc.MiddleName + " " + pc.LastName,
                    Phone = pc.PhoneNum
                }).ToListAsync();
        }

        public async Task<List<PatientAttendanceDTO>> GetPatientsInClinicAsync()
        {
            return await _primeContext.PatientAttendances
                .Where(pa => pa.DepartureTime == null)
                .Select(pa => new PatientAttendanceDTO
                {
                    Id = pa.Id,
                    PatientId = pa.PatientId,
                    ArrivalTime = pa.ArrivalTime,
                    DepartureTime = pa.DepartureTime
                }).ToListAsync();
        }

        public async Task MarkArrivalAsync(PatientAttendanceDTO dto)
        {
            var pa = new PatientAttendance
            {
                PatientId = dto.PatientId,
                ArrivalTime = DateTime.UtcNow,
                DepartureTime = null
            };

            _primeContext.PatientAttendances.Add(pa);
            await _primeContext.SaveChangesAsync();
        }

        public async Task<bool> MarkDepartureAsync(int id)
        {
            var pa = await _primeContext.PatientAttendances.FindAsync(id);
            if (pa == null)
            {
                return false;
            }

            pa.DepartureTime = DateTime.UtcNow;
            await _primeContext.SaveChangesAsync();
            return true;
        }


        public async Task<string> GetPAtientClinicStatus(int patientId) {
            var attendanceRecord = await _primeContext.PatientAttendances
                    .Where(pa => pa.PatientId == patientId && pa.DepartureTime == null)
                    .FirstOrDefaultAsync();

            if (attendanceRecord != null)
            {
                return "Inclinic";
            }
            else
            {
                return "NotInClinic";
            }
        }
    }
}
