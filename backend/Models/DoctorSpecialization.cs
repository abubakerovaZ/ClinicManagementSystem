namespace projektServer.Models
{
    public class DoctorSpecialization
    {
        public int UserID { get; set; }
        public User Doctor { get; set; }

        public int SpecializationID { get; set; }
        public Specialization Specialization { get; set; }
    }

}
