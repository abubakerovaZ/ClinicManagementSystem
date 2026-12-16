namespace projektServer.Models.AdminModels.DTO
{
    public class PatientAttendanceDTO
    {
        public int Id { get; set; }
        public int PatientId { get; set; }
        public DateTime ArrivalTime { get; set; }
        public DateTime? DepartureTime { get; set; }
    }
}
