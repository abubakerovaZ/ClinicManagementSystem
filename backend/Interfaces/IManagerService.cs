using projektServer.Models.ManagerModels.DTO;

namespace projektServer.Interfaces
{
    public interface IManagerService
    {
        Task<List<UserDto>> GetAllUsersWithRolesAsync();
        Task RevokeAccessAsync(int userId);
        Task<UserDto> GetUserProfileAsync(int userId);




        Task<IEnumerable<ServiceFrequencyDto>> GetServiceFrequencyAsync(DateTime startDate, DateTime endDate);
        Task<IEnumerable<DoctorLoadDto>> GetDoctorLoadPercentageAsync(DateTime startDate, DateTime endDate);
        Task<IEnumerable<DoctorPopularityDto>> GetDoctorPopularityAsync(DateTime startDate, DateTime endDate);
    }
}
