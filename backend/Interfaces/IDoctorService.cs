using projektServer.Models;
using projektServer.Models.DoctorModels;
using projektServer.Models.DoctorModels.DTO;

namespace projektServer.Interfaces
{
    public interface IDoctorService
    {
        Task CreatePerformedProcedureAsync(PerformedProcedureDto performedProcedureDto);
        Task<ConsultationRecord> CreateConsultationRecordAsync(ConsultationRecord consultationRecord);
        Task CreateTreatmentServiceAsync(TreatmentService treatmentService);
        Task<List<ConsultationRecordDto>> GetProtocolsByPatientIdAsync(int patientId);
        Task<string> GetPatientFullNameAsync(int patientId);
        Task<string> GetDoctorFullNameAsync(int patientId);

    }
}
