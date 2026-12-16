using projektServer.Models.AdminModels;
using System.Data;
using System.Text.Json.Serialization;

namespace projektServer.Models
{
    public class User
    {
        public int UserID { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string MiddleName { get; set; }
        public string Password { get; set; }
        public string Email { get; set; }
        public string PhoneNum { get; set; }
        public int? RoleID { get; set; }
        public Role Role { get; set; }
        public bool IsActive { get; set; }
        public DateTime CreatedOn { get; set; }

        

        [JsonIgnore]
        public ICollection<DoctorSpecialization> DoctorSpecializations { get; set; }
        [JsonIgnore]
        public ICollection<DoctorLocalService> DoctorServices { get; set; }
        [JsonIgnore]
        public ICollection<Record> Records { get; set; }
        [JsonIgnore]
        public ICollection<WorkSchedule> WorkSchedules { get; set; }
    }

}
