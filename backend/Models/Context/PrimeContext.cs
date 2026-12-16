using Microsoft.EntityFrameworkCore;
using projektServer.Models.AdminModels;
using projektServer.Models.DoctorModels;

namespace projektServer.Models.Context
{
    public class PrimeContext : DbContext
    {

        public PrimeContext(DbContextOptions<PrimeContext> options)
        : base(options)
        {

        }

        public DbSet<Movie> Movies { get; set; } = null;
        public DbSet<Employee> Employees { get; set; } = null;
        public DbSet<Role> Roles { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<Specialization> Specializations { get; set; }
        public DbSet<DoctorSpecialization> DoctorsSpecializations { get; set; }
        public DbSet<PatientCard> PatientCards { get; set; }
        public DbSet<LocalService> LocalServices { get; set; }
        public DbSet<DoctorLocalService> DoctorsServices { get; set; }
        public DbSet<Record> Records { get; set; }
        public DbSet<WorkSchedule> WorkSchedules { get; set; }

        public DbSet<Recognition> Recognitions { get; set; }
        public DbSet<PatientRecognition> PatientRecognitions { get; set; }



        public DbSet<ConsultationRecord> ConsultationRecords { get; set; }
        public DbSet<Prescription> Prescriptions { get; set; }
        public DbSet<Referral> Referrals { get; set; }
        public DbSet<ExternalService> ExternalServices { get; set; }
        public DbSet<TreatmentService> TreatmentServices { get; set; }
        public DbSet<PerformedProcedure> PerformedProcedures { get; set; }
        public DbSet<PatientAttendance> PatientAttendances { get; set; }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<User>()
                .HasOne(u => u.Role)
                .WithMany(r => r.Users)
                .HasForeignKey(u => u.RoleID);

            modelBuilder.Entity<DoctorSpecialization>()
                .HasKey(ds => new { ds.UserID, ds.SpecializationID });

            modelBuilder.Entity<DoctorSpecialization>()
                .HasOne(ds => ds.Doctor)
                .WithMany(u => u.DoctorSpecializations)
                .HasForeignKey(ds => ds.UserID);

            modelBuilder.Entity<DoctorSpecialization>()
                .HasOne(ds => ds.Specialization)
                .WithMany(s => s.DoctorSpecializations)
                .HasForeignKey(ds => ds.SpecializationID);

            modelBuilder.Entity<LocalService>()
                .Property(ls => ls.ServicePrice)
                .HasColumnType("decimal(18,2)");
            modelBuilder.Entity<LocalService>()
                .HasKey(ls => ls.ServiceID);

            modelBuilder.Entity<DoctorLocalService>()
                .HasKey(ds => new { ds.UserID, ds.ServiceID }); // Определяем составной ключ

            modelBuilder.Entity<DoctorLocalService>()
                .HasOne(ds => ds.Doctor)
                .WithMany(u => u.DoctorServices)
                .HasForeignKey(ds => ds.UserID); // Связываем с таблицей Users по UserID

            modelBuilder.Entity<DoctorLocalService>()
                .HasOne(ds => ds.Service)
                .WithMany()
                .HasForeignKey(ds => ds.ServiceID);

            modelBuilder.Entity<PatientCard>()
                .HasKey(pc => pc.PatientID);

            // Настройка для сущности Recognition
            modelBuilder.Entity<Recognition>()
                .HasKey(r => r.ID);

            // Настройка для сущности PatientRecognition
            modelBuilder.Entity<PatientRecognition>()
                .HasKey(pr => pr.ID);

            modelBuilder.Entity<PatientRecognition>()
                .HasOne(pr => pr.Patient)
                .WithMany(pc => pc.PatientRecognitions)
                .HasForeignKey(pr => pr.PatientID);

            modelBuilder.Entity<PatientRecognition>()
                .HasOne(pr => pr.Recognition)
                .WithMany(r => r.PatientRecognitions)
                .HasForeignKey(pr => pr.RecognitionID);

            // Другие конфигурации сущностей здесь

            base.OnModelCreating(modelBuilder);
        }


    }
}
