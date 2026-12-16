using System.Text.Json.Serialization;

namespace projektServer.Models.DoctorModels
{
    public class TreatmentService
    {
        public int Id { get; set; }
        public int ConsultationId { get; set; }
        public int ServiceId { get; set; }
        public string Dosage { get; set; }
        public string Frequency { get; set; }
        public string Duration { get; set; }
        public string? Notes { get; set; }
        public double[]? Points { get; set; }  // JSON string to store points
        public string? Color { get; set; }


        // Навигационные свойства для внешних ключей
        [JsonIgnore]
        public LocalService Service { get; set; }
        [JsonIgnore]
        public ConsultationRecord Consultation { get; set; }
    }
}
