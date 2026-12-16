using Microsoft.EntityFrameworkCore;
using projektServer.Interfaces;
using projektServer.Models;
using projektServer.Models.Context;

namespace projektServer.Services
{
    public class UserService : IUserService
    {
        private readonly PrimeContext _primeContext;

        public UserService(PrimeContext primeContext)
        {
            _primeContext = primeContext;
        }

        


    }
}
