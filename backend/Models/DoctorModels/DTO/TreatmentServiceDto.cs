namespace projektServer.Models.DoctorModels.DTO
{
    public class TreatmentServiceDto
    {
        public int ServiceId { get; set; }
        public string Dosage { get; set; }
        public string Frequency { get; set; }
        public string Duration { get; set; }
        public string Notes { get; set; }
        public double[]? Points { get; set; }  // JSON string to store points
        public string Color { get; set; } = string.Empty;
    }
}
