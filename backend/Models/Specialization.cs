using System.Text.Json.Serialization;

namespace projektServer.Models
{
    public class Specialization
    {
        public int SpecializationID { get; set; }
        public string SpecializationName { get; set; }

        [JsonIgnore]
        public ICollection<DoctorSpecialization> DoctorSpecializations { get; set; }
    }

}
