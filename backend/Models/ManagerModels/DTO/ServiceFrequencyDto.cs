namespace projektServer.Models.ManagerModels.DTO
{
    public class ServiceFrequencyDto
    {
        public string ServiceName { get; set; }
        public int Frequency { get; set; }
        public double Percentage { get; set; } // Дополнительно, если нужно показывать процент от общего количества
    }
}
