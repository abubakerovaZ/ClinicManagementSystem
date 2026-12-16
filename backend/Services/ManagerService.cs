using Microsoft.EntityFrameworkCore;
using projektServer.Interfaces;
using projektServer.Models.Context;
using projektServer.Models.ManagerModels.DTO;
namespace projektServer.Services
{
    public class ManagerService : PatientService, IManagerService
    {
        private readonly PrimeContext _primeContext;

        public ManagerService(PrimeContext primeContext)
        {
            _primeContext = primeContext;
        }

        public async Task<List<UserDto>> GetAllUsersWithRolesAsync()
        {
            var users = await _primeContext.Users
                .Include(u => u.Role)
                .Where(u => u.Role.RoleID != 3) // Exclude users with RoleID = 3
                .ToListAsync();

            var userDtos = users.Select(u => new UserDto
            {
                UserID = u.UserID,
                FullName = $"{u.LastName} {u.FirstName} {u.MiddleName}",
                Email = u.Email,
                PhoneNum = u.PhoneNum,
                RoleName = u.Role?.RoleName,
                IsActive = u.IsActive
            }).ToList();

            return userDtos;
        }

        public async Task RevokeAccessAsync(int userId)
        {
            var user = await _primeContext.Users.FindAsync(userId);
            if (user != null)
            {
                user.IsActive = false;
                _primeContext.Users.Update(user);
                await _primeContext.SaveChangesAsync();
            }
        }

        public async Task<UserDto> GetUserProfileAsync(int userId)
        {
            var user = await _primeContext.Users
                .Include(u => u.Role)
                .FirstOrDefaultAsync(u => u.UserID == userId);

            if (user == null) return null;

            var userDto = new UserDto
            {
                UserID = user.UserID,
                FullName = $"{user.LastName} {user.FirstName} {user.MiddleName} ",
                Email = user.Email,
                PhoneNum = user.PhoneNum,
                RoleName = user.Role?.RoleName
            };

            return userDto;
        }



        public async Task<IEnumerable<ServiceFrequencyDto>> GetServiceFrequencyAsync(DateTime startDate, DateTime endDate)
        {
            var totalRecords = await _primeContext.Records
                .Where(r => r.AppoinmentDate >= startDate && r.AppoinmentDate <= endDate && r.IsActual)
                .Include(r => r.Service) // Ensure the Service entity is included
                .ToListAsync();

            var serviceFrequency = totalRecords
                .Where(r => r.Service != null) // Filter out records with null Service
                .GroupBy(r => r.Service.ServiceName)
                .Select(g => new ServiceFrequencyDto
                {
                    ServiceName = g.Key,
                    Frequency = g.Count(),
                    Percentage = (double)g.Count() / totalRecords.Count() * 100
                })
                .ToList();

            return serviceFrequency;
        }


        public async Task<IEnumerable<DoctorLoadDto>> GetDoctorLoadPercentageAsync(DateTime startDate, DateTime endDate)
        {
            var totalRecords = await _primeContext.Records
                .Where(r => r.AppoinmentDate >= startDate && r.AppoinmentDate <= endDate && r.IsActual)
                .Include(r => r.Doctor) // Ensure the Doctor entity is included
                .ToListAsync();

            var doctorLoad = totalRecords
                .Where(r => r.Doctor != null) // Filter out records with null Doctor
                .GroupBy(r => r.Doctor)
                .Select(g => new DoctorLoadDto
                {
                    DoctorName = $"{g.Key.FirstName} {g.Key.LastName}",
                    LoadPercentage = (double)g.Count() / totalRecords.Count() * 100
                })
                .ToList();

            return doctorLoad;
        }



        public async Task<IEnumerable<DoctorPopularityDto>> GetDoctorPopularityAsync(DateTime startDate, DateTime endDate)
        {
            var totalRecords = await _primeContext.Records
                .Where(r => r.AppoinmentDate >= startDate && r.AppoinmentDate <= endDate && r.IsActual)
                .Include(r => r.Doctor) // Ensure the Doctor entity is included
                .ToListAsync();

            var doctorPopularity = totalRecords
                .Where(r => r.Doctor != null) // Filter out records with null Doctor
                .GroupBy(r => r.Doctor)
                .Select(g => new DoctorPopularityDto
                {
                    DoctorName = $"{g.Key.FirstName} {g.Key.LastName}",
                    Popularity = g.Count()
                })
                .ToList();

            return doctorPopularity;
        }



    }
}
