namespace projektServer.Models.DoctorModels
{
    public class Referral
    {
        public int Id { get; set; }
        public int ConsultationId { get; set; }
        public string Department { get; set; }
        public string Reason { get; set; }
        public string Notes { get; set; }

        // Навигационное свойство для внешнего ключа
        public ConsultationRecord Consultation { get; set; }
    }
}
