namespace projektServer.Models.ManagerModels.DTO
{
    public class UserDto
    {
        public int UserID { get; set; }
        public string FullName { get; set; }
        public string Email { get; set; }
        public string PhoneNum { get; set; }
        public string RoleName { get; set; }
        public bool IsActive { get; set; }
    }
}
