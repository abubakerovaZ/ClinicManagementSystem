namespace projektServer.Models
{
    public class Record
    {
        public int RecordID { get; set; }
        public int DoctorID { get; set; }
        public User Doctor { get; set; }
        public int PatientID { get; set; }
        public PatientCard Patient { get; set; }
        public int ServiceID { get; set; }
        public LocalService Service { get; set; }
        public DateTime AppoinmentDate { get; set; }
        public TimeSpan? BeginTime { get; set; }
        public TimeSpan? EndTime { get; set; }
        public string? Notes { get; set; }
        public bool IsActual { get; set; }
    }
}
