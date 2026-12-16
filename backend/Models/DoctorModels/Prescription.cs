namespace projektServer.Models.DoctorModels
{
    public class Prescription
    {
        public int Id { get; set; }
        public int ConsultationId { get; set; }
        public string MedicationName { get; set; }
        public string Dosage { get; set; }
        public string Frequency { get; set; }
        public string Duration { get; set; }
        public string Notes { get; set; }

        // Навигационное свойство для внешнего ключа
        public ConsultationRecord Consultation { get; set; }
    }
}
