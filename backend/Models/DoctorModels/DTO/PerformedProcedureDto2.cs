namespace projektServer.Models.DoctorModels.DTO
{
    public class PerformedProcedureDto2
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
        public string DoctorName { get; set; }
        public string ServiceName { get; set; }
        public string PatientName { get; set; }
    }
}
