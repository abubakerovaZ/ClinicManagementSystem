namespace projektServer.Models.DoctorModels
{
    public class ExternalService
    {
        public int Id { get; set; }
        public int ConsultationId { get; set; }
        public string ServiceName { get; set; }
        public string Notes { get; set; }

        // Навигационное свойство для внешнего ключа
        public ConsultationRecord Consultation { get; set; }
    }
}
