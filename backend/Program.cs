using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using projektServer.Interfaces;
using projektServer.Models;
using projektServer.Models.Context;
using projektServer.Services;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

if (builder.Environment.IsDevelopment())
{
    builder.Configuration
        .AddJsonFile("appsettings.Local.json", optional: true, reloadOnChange: true)
        .AddEnvironmentVariables()
        .AddCommandLine(args);
}

// Add services to the container.

builder.Services.AddDbContext<PrimeContext>(options =>
            options.UseSqlServer(builder.Configuration.GetConnectionString("PrimeContext")));

builder.Services.AddCors(options => options.AddPolicy("CorsPolicy",
        builder => builder.SetIsOriginAllowed(_ => true)
            .AllowAnyMethod()
            .AllowAnyHeader()
            .AllowCredentials()
    )
);




//builder.Services.Configure<JWTSettings>(builder.Configuration.GetSection("JWTSettings"));

//var secretKey = builder.Configuration.GetSection("JWTSettings: SecretKey").Value;
//var issuer = builder.Configuration.GetSection("JWTSettings: Issuer").Value;
//var audience = builder.Configuration.GetSection("JWTSettings: Audience").Value;
//var signingKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey));

//builder.Services.AddAuthentication(options =>
//{
//    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
//    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
//    options.DefaultScheme = JwtBearerDefaults.AuthenticationScheme;
//})
//.AddJwtBearer(options =>
//{
//    options.TokenValidationParameters = new TokenValidationParameters
//    {
//        ValidateIssuer = true,
//        ValidIssuer = issuer,
//        ValidateAudience = true,
//        ValidAudience = audience,
//        ValidateLifetime = true,
//        IssuerSigningKey = signingKey,
//        ValidateIssuerSigningKey = true
//    };
//});



builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();


//dop services||||||||||||||||||||||
builder.Services.AddScoped<IAdminService, AdminService>();
builder.Services.AddScoped<IManagerService, ManagerService>();
builder.Services.AddScoped<IDoctorService, DoctorService>();
builder.Services.AddScoped<IPatientService, PatientService>();
builder.Services.AddScoped<IPasswordHasher<User>, PasswordHasher<User>>();
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<PatientAttendanceService>();


var app = builder.Build();

app.UseCors();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.UseCors("CorsPolicy");

app.MapControllers();

app.Run();
