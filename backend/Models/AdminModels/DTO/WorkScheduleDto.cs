namespace projektServer.Models.AdminModels.DTO
{
    public class WorkScheduleDto
    {
        public int UserID { get; set; }
        public DateTime ScheduleDate { get; set; }
        public TimeSpan? BeginTime { get; set; }
        public TimeSpan? EndTime { get; set; }
    }

}
