using System.Text.Json.Serialization;

namespace projektServer.Models.DoctorModels
{
    public class PerformedProcedure
    {
        public int Id { get; set; }
        public int DoctorId { get; set; }
        public int PatientId { get; set; }
        public int ServiceId { get; set; }
        public int ServicePrice { get; set; }
        public string Quantity { get; set; }
        public string? Notes { get; set; }
        public string? Status { get; set; }
        public DateTime PerformedDate { get; set; }
        public TimeSpan PerformedTime { get; set; }

        // Навигационные свойства для внешних ключей
        [JsonIgnore]
        public User Doctor { get; set; }
        [JsonIgnore]
        public PatientCard Patient { get; set; }
        [JsonIgnore]
        public LocalService Service { get; set; }
    }
}
