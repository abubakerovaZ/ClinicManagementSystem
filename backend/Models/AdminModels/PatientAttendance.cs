namespace projektServer.Models.AdminModels
{
    public class PatientAttendance
    {
        public int Id { get; set; }
        public int PatientId { get; set; }
        public DateTime ArrivalTime { get; set; }
        public DateTime? DepartureTime { get; set; }
    }
}
