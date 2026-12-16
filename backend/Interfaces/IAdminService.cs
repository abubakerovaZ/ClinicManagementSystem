using projektServer.Models;
using projektServer.Models.AdminModels.DTO;
using projektServer.Models.DoctorModels;
using projektServer.Models.DoctorModels.DTO;

namespace projektServer.Interfaces
{
    public interface IAdminService
    {
        Task<bool> RegisterUserAsync(UserRegisterDto userDto);
        Task<UserUpdateDto> GetUserForUpdateAsync(int userId);
        Task<bool> UpdateUserAsync(int userId, UserUpdateDto userDto);


        Task<bool> CreatePatientCardAsync(PatientCardDto patientCardDto);
        Task<PatientCardDto> GetPatientCardAsync(int patientId);
        Task<List<PatientCard>> GetAllPatientsAsync();
        Task UpdatePatientAsync(PatientCard patient);
        Task<PatientCard> CreatePatientAsync(PatientCard patient);
        Task<PatientCard> GetPatientByIdAsync(int patientId);
        Task<PatientCard> GetPatientByIdAsync2(int patientId);
        Task<bool> UpdatePatientCardAsync(int patientId, PatientCardDto patientCardDto);


        Task<bool> UpdateServiceAsync(int serviceId, LocalServiceDto localServiceDto);
        Task<List<LocalServiceDto>> GetAllServicesAsync();
        Task<LocalServiceDto> GetServiceByIdAsync(int serviceId);
        Task<bool> CreateServiceAsync(LocalServiceDto localServiceDto);


        Task<bool> AddSpecializationToDoctorAsync(int doctorId, int specializationId);
        Task<bool> RemoveSpecializationFromDoctorAsync(int doctorId, int specializationId);


        Task<bool> AddWorkSchedulesAsync(List<WorkScheduleDto> workSchedules);

        Task CreateRecordAsync(RecordDto recordDto);
        Task<List<Record>> GetRecordsByDoctorIdAsync(int doctorId);
        Task<List<Record>> GetRecordsByPatientIdAsync(int patientId);
        Task<List<PerformedProcedure>> GetPerformedProceduresByPatientIdAsync(int patientId);

        Task<List<RecordDTO>> GetRecordsAsync();
        Task<RecordDTO> CreateRecordAsync(RecordDTO recordDto);
        Task<List<RecordDTO>> GetRecordsByDoctorIdAsync2(int doctorId);
        Task<bool> DeleteRecordAsync(int recordId);





        ////////////

    }
}
