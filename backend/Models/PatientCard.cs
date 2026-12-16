using System.Text.Json.Serialization;

namespace projektServer.Models
{
    public class PatientCard
    {
        public int PatientID { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string MiddleName { get; set; }
        public DateTime DateOfBirth { get; set; }
        public string? Address { get; set; }
        public string PhoneNum { get; set; }
        public string? PhoneNumDop { get; set; }
        public string? PhoneNumDopOwner { get; set; }
        public string Gender { get; set; }
        public string? Population { get; set; }
        public string? DeseaseDop { get; set; }
        public bool IsActive { get; set; }
        public DateTime CreatedOn { get; set; }

        [JsonIgnore]
        public ICollection<PatientRecognition>? PatientRecognitions { get; set; }
    }

}
