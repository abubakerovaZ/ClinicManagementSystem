namespace projektServer.Models.AdminModels
{
    public class DoctorLocalService
    {
        public int UserID { get; set; }
        public User Doctor { get; set; }

        public int ServiceID { get; set; }
        public LocalService Service { get; set; }
    }
}
