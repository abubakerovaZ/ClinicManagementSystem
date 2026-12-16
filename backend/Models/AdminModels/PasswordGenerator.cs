namespace projektServer.Models.AdminModels
{
    public static class PasswordGenerator
    {
        private static readonly Random _random = new Random();

        public static string GeneratePassword(int length = 8)
        {
            const string validChars = "ABCDEFGHJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*?_-";
            return new string(Enumerable.Repeat(validChars, length)
              .Select(s => s[_random.Next(s.Length)]).ToArray());
        }
    }
}
