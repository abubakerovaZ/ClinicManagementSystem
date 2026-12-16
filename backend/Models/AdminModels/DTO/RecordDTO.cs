namespace projektServer.Models.AdminModels.DTO
{
    public class RecordDTO
    {
        public int RecordID { get; set; }
        public int DoctorID { get; set; }
        public int PatientID { get; set; }
        public int ServiceID { get; set; }
        public DateTime AppoinmentDate { get; set; }
        public TimeSpan? BeginTime { get; set; }
        public TimeSpan? EndTime { get; set; }
        public string? Notes { get; set; }
        public bool IsActual { get; set; }
    }
}
