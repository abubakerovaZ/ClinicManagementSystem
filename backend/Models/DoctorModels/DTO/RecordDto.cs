namespace projektServer.Models.DoctorModels.DTO
{
    public class RecordDto
    {
        public int DoctorID { get; set; }
        public int PatientId {  get; set; }
        public int ServiceID { get; set; }
        public DateTime AppointmentDate { get; set; }
        public TimeSpan? BeginTime { get; set; }
        public TimeSpan? EndTime { get; set; }
        public string Notes { get; set; }
    }
}
