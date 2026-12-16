namespace projektServer.Models
{
    public class Recognition
    {
        public int ID { get; set; }
        public string RecognitionName { get; set; }

        public ICollection<PatientRecognition> PatientRecognitions { get; set; }
    }
}
