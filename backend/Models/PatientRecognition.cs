namespace projektServer.Models
{
    public class PatientRecognition
    {
        public int ID { get; set; }
        public int PatientID { get; set; }
        public int RecognitionID { get; set; }

        public PatientCard Patient { get; set; }
        public Recognition Recognition { get; set; }
    }
}
