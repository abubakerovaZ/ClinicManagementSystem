using Microsoft.EntityFrameworkCore;
using projektServer.Interfaces;
using projektServer.Models.AdminModels.DTO;
using projektServer.Models;
using projektServer.Models.Context;
using projektServer.Models.DoctorModels;
using projektServer.Models.DoctorModels.DTO;
namespace projektServer.Services
{
    public class DoctorService : PatientService, IDoctorService   
    {
        private readonly PrimeContext _primeContext;

        public DoctorService(PrimeContext primeContext)
        {
            _primeContext = primeContext;
        }

        public async Task<string> GetPatientFullNameAsync(int patientId)
        {
            var patient = await _primeContext.PatientCards.FindAsync(patientId);

            if (patient == null)
            {
                throw new Exception("Patient not found");
            }

            return $"{patient.FirstName} {patient.MiddleName} {patient.LastName} ";
        }
        public async Task<string> GetDoctorFullNameAsync(int doctorId)
        {
            var doctor = await _primeContext.Users.FindAsync(doctorId);

            if (doctor == null)
            {
                throw new Exception("Patient not found");
            }

            return $"{doctor.LastName} {doctor.FirstName} {doctor.MiddleName}";
        }


        public async Task CreatePerformedProcedureAsync(PerformedProcedureDto performedProcedureDto)
        {
            var record = await _primeContext.Records
                .Include(r => r.Doctor)
                .Include(r => r.Patient)
                .Include(r => r.Service)
                .FirstOrDefaultAsync(r => r.RecordID == performedProcedureDto.Id);

            if (record == null)
            {
                throw new Exception("Record not found");
            }

            var performedProcedure = new PerformedProcedure
            {
                DoctorId = record.DoctorID,
                PatientId = record.PatientID,
                ServiceId = record.ServiceID,
                ServicePrice = (int)record.Service.ServicePrice,
                Quantity = performedProcedureDto.Quantity,
                Notes = performedProcedureDto.Notes,
                Status = "Completed",
                PerformedDate = performedProcedureDto.PerformedDate,
                PerformedTime = performedProcedureDto.PerformedTime,
                Doctor = record.Doctor,
                Patient = record.Patient,
                Service = record.Service
            };

            record.IsActual = false;

            _primeContext.PerformedProcedures.Add(performedProcedure);
            await _primeContext.SaveChangesAsync();
        }

        public async Task<ConsultationRecord> CreateConsultationRecordAsync(ConsultationRecord consultationRecord)
        {
            _primeContext.ConsultationRecords.Add(consultationRecord);
            await _primeContext.SaveChangesAsync();
            return consultationRecord;
        }

        public async Task CreateTreatmentServiceAsync(TreatmentService treatmentService)
        {
            _primeContext.TreatmentServices.Add(treatmentService);
            await _primeContext.SaveChangesAsync();
        }


        public async Task<List<ConsultationRecordDto>> GetProtocolsByPatientIdAsync(int patientId)
        {
            var consultationRecords = await _primeContext.ConsultationRecords
                .Where(cr => cr.PatientId == patientId)
                .ToListAsync();

            var consultationRecordIds = consultationRecords.Select(cr => cr.Id).ToList();

            var treatmentServices = await _primeContext.TreatmentServices
                .Where(ts => consultationRecordIds.Contains(ts.ConsultationId))
                .ToListAsync();

            var protocols = consultationRecords.Select(cr => new ConsultationRecordDto
            {
                DoctorId = cr.DoctorId,
                PatientId = cr.PatientId,
                ConsultDate = cr.ConsultDate,
                ConsultFirstDate = (DateTime)cr.ConsultFirstDate,
                Complaints = cr.Complaints,
                Inspections = cr.Inspections,
                Diagnosis = cr.Diagnosis,
                TreatmentServices = treatmentServices
                    .Where(ts => ts.ConsultationId == cr.Id)
                    .Select(ts => new TreatmentServiceDto
                    {
                        ServiceId = ts.ServiceId,
                        Dosage = ts.Dosage,
                        Frequency = ts.Frequency,
                        Duration = ts.Duration,
                        Notes = ts.Notes,
                        Points = ts.Points,
                        Color = ts.Color
                    }).ToList()
            }).ToList();

            return protocols;
        }

        



    }
}
