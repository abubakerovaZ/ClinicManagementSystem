using System.Text.Json.Serialization;

namespace projektServer.Models.DoctorModels
{
    public class ConsultationRecord
    {
        public int Id { get; set; }
        public int DoctorId { get; set; }
        public int PatientId { get; set; }
        public DateTime ConsultDate { get; set; }
        public DateTime? ConsultFirstDate { get; set; }
        public string Complaints { get; set; }
        public string Inspections { get; set; }
        public string Diagnosis { get; set; }

        

        // Навигационное свойство для внешнего ключа
        [JsonIgnore]
        public User Doctor { get; set; }
        [JsonIgnore]
        public PatientCard Patient { get; set; }
    }
}
