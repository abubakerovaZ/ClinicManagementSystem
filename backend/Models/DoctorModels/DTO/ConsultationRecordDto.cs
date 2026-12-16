namespace projektServer.Models.DoctorModels.DTO
{
    public class ConsultationRecordDto
    {
        public int DoctorId { get; set; }
        public int PatientId { get; set; }
        public DateTime ConsultDate { get; set; }
        public DateTime ConsultFirstDate { get; set; }
        public string Complaints { get; set; }
        public string Inspections { get; set; }
        public string Diagnosis { get; set; }
        public List<TreatmentServiceDto> TreatmentServices { get; set; }
    }
}
