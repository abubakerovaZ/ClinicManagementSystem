using projektServer.Interfaces;
using projektServer.Models.Context;
namespace projektServer.Services
{
    public class AuthService: IAuthService
    {
        private readonly PrimeContext _primeContext;

        public AuthService(PrimeContext primeContext)
        {
            _primeContext = primeContext;
        }
    }
}
