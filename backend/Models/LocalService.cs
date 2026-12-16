using System.Text.Json.Serialization;

namespace projektServer.Models
{
    public class LocalService
    {
        public int ServiceID { get; set; }
        public string ServiceName { get; set; }
        public decimal ServicePrice { get; set; }

        [JsonIgnore]
        public ICollection<Record> Records { get; set; }
    }

}
