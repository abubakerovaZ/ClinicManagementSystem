using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using projektServer.Interfaces;
using projektServer.Models;
using projektServer.Models.AdminModels;
using projektServer.Models.AdminModels.DTO;
using projektServer.Models.Context;
using projektServer.Models.DoctorModels;
using projektServer.Models.DoctorModels.DTO;
using System.Numerics;
namespace projektServer.Services
{
    public class AdminService : PatientService, IAdminService
    {
        private readonly PrimeContext _primeContext;
        private readonly IPasswordHasher<User> _passwordHasher;

        public AdminService(PrimeContext primeContext, IPasswordHasher<User> passwordHasher)
        {
            _primeContext = primeContext;
            _passwordHasher = passwordHasher;
        }

        /// <summary>
        /// ACTIONS WITH USER PROFILE
        /// </summary>
        /// <param name="userDto"></param>
        /// <returns></returns>

        public async Task<bool> RegisterUserAsync(UserRegisterDto userDto)
        {
            try
            {
                var role = await _primeContext.Roles.FirstOrDefaultAsync(r => r.RoleName == userDto.RoleNAme);
                if (role == null) return false;

                var user = new User
                {
                    FirstName = userDto.FirstName,
                    LastName = userDto.LastName,
                    MiddleName = userDto.MiddleName,
                    Email = userDto.Email,
                    PhoneNum = userDto.PhoneNum,
                    Role = role,
                    IsActive = true,
                    CreatedOn = DateTime.Now
                };

                user.Password = _passwordHasher.HashPassword(user, userDto.Password);
                _primeContext.Users.Add(user);
                await _primeContext.SaveChangesAsync();
                return true;
            }
            catch
            {
                // Обработка ошибки
                return false;
            }
        }

        public async Task<UserUpdateDto> GetUserForUpdateAsync(int userId)
        {
            var user = await _primeContext.Users
                                          .FirstOrDefaultAsync(u => u.UserID == userId);

            if (user == null)
            {
                return null; // Пользователь не найден
            }

            return new UserUpdateDto
            {
                FirstName = user.FirstName,
                LastName = user.LastName,
                MiddleName = user.MiddleName,
                Email = user.Email,
                PhoneNum = user.PhoneNum,
                RoleName = user.Role?.RoleName, // Проверка на null, так как роль может отсутствовать
                IsActive = user.IsActive
            };
        }

        public async Task<bool> UpdateUserAsync(int userId, UserUpdateDto userDto)
        {
            try
            {
                var user = await _primeContext.Users.FirstOrDefaultAsync(u => u.UserID == userId);
                if (user == null)
                {
                    return false; // Пользователь не найден
                }

                user.FirstName = userDto.FirstName;
                user.LastName = userDto.LastName;
                user.MiddleName = userDto.MiddleName;
                user.Email = userDto.Email;
                user.PhoneNum = userDto.PhoneNum;
                user.IsActive = userDto.IsActive;

                if (userDto.RoleName != null)
                {
                    // Ищем роль по имени
                    var role = await _primeContext.Roles
                        .FirstOrDefaultAsync(r => r.RoleName == userDto.RoleName);

                    if (role != null)
                    {
                        user.RoleID = role.RoleID;
                        user.Role = role;
                    }
                }

                _primeContext.Users.Update(user);
                await _primeContext.SaveChangesAsync();
                return true;
            }
            catch
            {
                // Обработка ошибки
                return false;
            }
        }

        public async Task<bool> DeactivateUserAsync(int userId)
        {
            try
            {
                var user = await _primeContext.Users.FindAsync(userId);
                if (user == null)
                    return false; // Пользователь не найден

                // Установка флага IsActive в false
                user.IsActive = false;

                await _primeContext.SaveChangesAsync();
                return true;
            }
            catch
            {
                // Обработка ошибки
                return false;
            }
        }








        /// <summary>
        /// actions with PatirntCard
        /// </summary>
        /// <param name="patientCardDto"></param>
        /// <returns></returns>

        public async Task<bool> CreatePatientCardAsync(PatientCardDto patientCardDto)
        {
            //using var transaction = await _primeContext.Database.BeginTransactionAsync();
            //try
            //{
            //    var patientCard = new PatientCard
            //    {
            //        FirstName = patientCardDto.FirstName,
            //        LastName = patientCardDto.LastName,
            //        MiddleName = patientCardDto.MiddleName,
            //        DateOfBirth = patientCardDto.DateOfBirth,
            //        Address = patientCardDto.Address,
            //        PhoneNum = patientCardDto.PhoneNum,
            //        PhoneNumDop = patientCardDto.PhoneNumDop,
            //        PhoneNumDopOwner = patientCardDto.PhoneNumDopOwner,
            //        Population = patientCardDto.Population,
            //        DeseaseDop = patientCardDto.DeseaseDop,
            //        IsActive = patientCardDto.IsActive,
            //        CreatedOn = DateTime.Now
            //    };

            //    _primeContext.PatientCards.Add(patientCard);
            //    await _primeContext.SaveChangesAsync();

            //    // Добавление PatientRecognition
            //    int recognitionId = patientCardDto.Recognition switch
            //    {
            //        "SocialNetwork" => 1,
            //        "Internet" => 2,
            //        "Familiar" => 3,
            //        "Referral" => 4,
            //        "Other" => 5,
            //        _ => throw new ArgumentException("Invalid recognition type")
            //    };

            //    var patientRecognition = new PatientRecognition
            //    {
            //        PatientID = patientCard.PatientID, // Используем сгенерированный PatientID
            //        RecognitionID = recognitionId
            //    };

            //    _primeContext.PatientRecognitions.Add(patientRecognition);
            //    await _primeContext.SaveChangesAsync(); // Сохраняем изменения в таблице PatientRecognition

            //    await transaction.CommitAsync();
            //    return true;
            //}
            //catch
            //{
            //    await transaction.RollbackAsync();
            //    return false;
            //}
            return false;
        }

        public async Task<PatientCardDto> GetPatientCardAsync(int patientId)
        {
            var patientCard = await _primeContext.PatientCards
                                                 .FirstOrDefaultAsync(p => p.PatientID == patientId);

            if (patientCard == null)
            {
                return null;
            }

            return new PatientCardDto
            {
                PatientID = patientCard.PatientID,
                FirstName = patientCard.FirstName,
                LastName = patientCard.LastName,
                MiddleName = patientCard.MiddleName,
                DateOfBirth = patientCard.DateOfBirth,
                Address = patientCard.Address,
                PhoneNum = patientCard.PhoneNum,
                PhoneNumDop = patientCard.PhoneNumDop,
                PhoneNumDopOwner = patientCard.PhoneNumDopOwner,
                Population = patientCard.Population,
                DeseaseDop = patientCard.DeseaseDop,
                IsActive = patientCard.IsActive
            };
        }


        public async Task<PatientCard> GetPatientByIdAsync(int patientId)
        {
            return await _primeContext.PatientCards.FindAsync(patientId);
        }

        public async Task UpdatePatientAsync(PatientCard patient)
        {
            _primeContext.PatientCards.Update(patient);
            await _primeContext.SaveChangesAsync();
        }


        public async Task<List<PatientCard>> GetAllPatientsAsync()
        {
            return await _primeContext.PatientCards
                .Where(p => p.IsActive)
                .ToListAsync();
        }

        public async Task<PatientCard> GetOnePatientsAsync(int patientId)
        {
            return await _primeContext.PatientCards.FirstOrDefaultAsync(p => p.PatientID == patientId);
        }



        public async Task<bool> UpdatePatientCardAsync(int patientId, PatientCardDto patientCardDto)
        {
            var patientCard = await _primeContext.PatientCards.FirstOrDefaultAsync(p => p.PatientID == patientId);
            if (patientCard == null)
            {
                return false;
            }

                patientCard.FirstName = patientCardDto.FirstName;
                patientCard.LastName = patientCardDto.LastName;
                patientCard.MiddleName = patientCardDto.MiddleName;
                patientCard.DateOfBirth = patientCardDto.DateOfBirth;
                patientCard.Address = patientCardDto.Address;
                patientCard.PhoneNum = patientCardDto.PhoneNum;
                patientCard.PhoneNumDop = patientCardDto.PhoneNumDop;
                patientCard.PhoneNumDopOwner = patientCardDto.PhoneNumDopOwner;
                patientCard.Population = patientCardDto.Population;
                patientCard.DeseaseDop = patientCardDto.DeseaseDop;
                patientCard.IsActive = patientCardDto.IsActive;

            _primeContext.PatientCards.Update(patientCard);
            await _primeContext.SaveChangesAsync();
            return true;
        }
        public async Task<bool> AddPatientToBlacklistAsync(int patientId)
        {
            try
            {
                var patient = await _primeContext.PatientCards.FindAsync(patientId);
                if (patient == null)
                    return false; // Пациент не найден

                // Установка флага IsActive в false
                patient.IsActive = false;

                await _primeContext.SaveChangesAsync();
                return true;
            }
            catch
            {
                // Обработка ошибки
                return false;
            }
        }




        /// <summary>
        /// ACTIONS WITH SERVICES
        /// </summary>
        /// <param name="localServiceDto"></param>
        /// <returns></returns>

        public async Task<bool> CreateServiceAsync(LocalServiceDto localServiceDto)
        {
            // Проверка на наличие уже существующей услуги с таким же именем
            var existingService = await _primeContext.LocalServices
                                                     .FirstOrDefaultAsync(s => s.ServiceName == localServiceDto.ServiceName);

            if (existingService != null)
            {
                return false; // Услуга с таким именем уже существует
            }

            var service = new LocalService
            {
                ServiceName = localServiceDto.ServiceName,
                ServicePrice = localServiceDto.ServicePrice
            };

            _primeContext.LocalServices.Add(service);
            await _primeContext.SaveChangesAsync();
            return true;
        }

        public async Task<LocalServiceDto> GetServiceByIdAsync(int serviceId)
        {
            var service = await _primeContext.LocalServices
                                             .FirstOrDefaultAsync(s => s.ServiceID == serviceId);

            if (service == null)
            {
                return null;
            }

            return new LocalServiceDto
            {
                ServiceID = service.ServiceID,
                ServiceName = service.ServiceName,
                ServicePrice = service.ServicePrice
            };
        }

        public async Task<List<LocalServiceDto>> GetAllServicesAsync()
        {
            return await _primeContext.LocalServices
                                      .Select(s => new LocalServiceDto
                                      {
                                          ServiceID = s.ServiceID,
                                          ServiceName = s.ServiceName,
                                          ServicePrice = s.ServicePrice
                                      }).ToListAsync();
        }

        public async Task<bool> UpdateServiceAsync(int serviceId, LocalServiceDto localServiceDto)
        {
            var service = await _primeContext.LocalServices.FirstOrDefaultAsync(s => s.ServiceID == serviceId);
            if (service == null)
            {
                return false;
            }

            // Проверка на наличие другой услуги с таким же именем
            var duplicateService = await _primeContext.LocalServices
                                                      .FirstOrDefaultAsync(s => s.ServiceName == localServiceDto.ServiceName && s.ServiceID != serviceId);
            if (duplicateService != null)
            {
                return false; // Дублирование найдено
            }

            service.ServiceName = localServiceDto.ServiceName;
            service.ServicePrice = localServiceDto.ServicePrice;

            _primeContext.LocalServices.Update(service);
            await _primeContext.SaveChangesAsync();
            return true;
        }
        ////
        ///    /// <summary>
        /// Actions for add specializations 
        /// </summary>
        /// <param name="doctorId"></param>
        /// <param name="specializationId"></param>
        /// <returns></returns>
        //!!!!!!!!!!!! это не для контроллера а именно для метода добавления специальности


        public async Task<bool> CreateSpecializationAsync(SpecializationDto specializationDto)
        {
            // Проверка на наличие уже существующей специальности с таким же именем
            var existingSpecialization = await _primeContext.Specializations
                                                            .FirstOrDefaultAsync(s => s.SpecializationName == specializationDto.SpecializationName);

            if (existingSpecialization != null)
            {
                return false; // Специальность с таким именем уже существует
            }

            var specialization = new Specialization
            {
                SpecializationName = specializationDto.SpecializationName
            };

            _primeContext.Specializations.Add(specialization);
            await _primeContext.SaveChangesAsync();
            return true;
        }

        public async Task<SpecializationDto> GetSpecializationByIdAsync(int specializationId)
        {
            var specialization = await _primeContext.Specializations
                                                    .FirstOrDefaultAsync(s => s.SpecializationID == specializationId);

            if (specialization == null)
            {
                return null;
            }

            return new SpecializationDto
            {
                SpecializationID = specialization.SpecializationID,
                SpecializationName = specialization.SpecializationName
            };
        }

        public async Task<List<SpecializationDto>> GetAllSpecializationsAsync()
        {
            return await _primeContext.Specializations
                                      .Select(s => new SpecializationDto
                                      {
                                          SpecializationID = s.SpecializationID,
                                          SpecializationName = s.SpecializationName
                                      }).ToListAsync();
        }

        public async Task<bool> UpdateSpecializationAsync(int specializationId, SpecializationDto specializationDto)
        {
            var specialization = await _primeContext.Specializations.FirstOrDefaultAsync(s => s.SpecializationID == specializationId);
            if (specialization == null)
            {
                return false;
            }

            // Проверка на наличие другой специальности с таким же именем
            var duplicateSpecialization = await _primeContext.Specializations
                                                             .FirstOrDefaultAsync(s => s.SpecializationName == specializationDto.SpecializationName && s.SpecializationID != specializationId);
            if (duplicateSpecialization != null)
            {
                return false; // Дублирование найдено
            }

            specialization.SpecializationName = specializationDto.SpecializationName;

            _primeContext.Specializations.Update(specialization);
            await _primeContext.SaveChangesAsync();
            return true;
        }
    

        /// <summary>
        /// Actions for add specializations to doctors
        /// </summary>
        /// <param name="doctorId"></param>
        /// <param name="specializationId"></param>
        /// <returns></returns>
        //!!!!!!!!!!!! это не для контроллера а именно для метода добавления специальности
        public async Task<bool> AddSpecializationToDoctorAsync(int doctorId, int specializationId)
        {
            var doctor = await _primeContext.Users.FindAsync(doctorId);
            if (doctor == null)
                return false; // Врач не найден

            var specialization = await _primeContext.Specializations.FindAsync(specializationId);
            if (specialization == null)
                return false; // Специализация не найдена

            doctor.DoctorSpecializations ??= new List<DoctorSpecialization>();

            if (!doctor.DoctorSpecializations.Any(ds => ds.SpecializationID == specializationId))
            {
                doctor.DoctorSpecializations.Add(new DoctorSpecialization
                {
                    Doctor = doctor,
                    Specialization = specialization
                });
                await _primeContext.SaveChangesAsync();
                return true; // Специализация успешно добавлена
            }
            else
            {
                return false; // У врача уже есть эта специализация
            }
        }

        public async Task<bool> RemoveSpecializationFromDoctorAsync(int doctorId, int specializationId)
        {
            var doctor = await _primeContext.Users.FindAsync(doctorId);
            if (doctor == null)
                return false; // Врач не найден

            var doctorSpecialization = doctor.DoctorSpecializations.FirstOrDefault(ds => ds.SpecializationID == specializationId);
            if (doctorSpecialization == null)
                return false; // У врача нет такой специализации

            doctor.DoctorSpecializations.Remove(doctorSpecialization);
            await _primeContext.SaveChangesAsync();
            return true; // Специализация успешно удалена
        }


        public async Task<bool> AddServiceToDoctorAsync(int doctorId, int serviceId)
        {
            var doctor = await _primeContext.Users.FindAsync(doctorId);
            if (doctor == null)
                return false; // Врач не найден

            var service = await _primeContext.LocalServices.FindAsync(serviceId);
            if (service == null)
                return false; // Услуга не найдена

            // Инициализируем свойство DoctorServices, если оно еще не инициализировано
            if (doctor.DoctorServices == null)
                doctor.DoctorServices = new List<DoctorLocalService>();

            if (!doctor.DoctorServices.Any(ds => ds.ServiceID == serviceId))
            {
                doctor.DoctorServices.Add(new DoctorLocalService
                {
                    Doctor = doctor,
                    Service = service
                });
                await _primeContext.SaveChangesAsync();
                return true; // Услуга успешно добавлена
            }
            else
            {
                return false; // У врача уже есть эта услуга
            }
        }


        public async Task<bool> RemoveServiceFromDoctorAsync(int doctorId, int serviceId)
        {
            var doctor = await _primeContext.Users.FindAsync(doctorId);
            if (doctor == null)
                return false; // Врач не найден

            var doctorService = doctor.DoctorServices.FirstOrDefault(ds => ds.ServiceID == serviceId);
            if (doctorService == null)
                return false; // У врача нет такой услуги

            doctor.DoctorServices.Remove(doctorService);
            await _primeContext.SaveChangesAsync();
            return true; // Услуга успешно удалена
        }

        /// <summary>
        /// Работа с графиком врачей
        /// </summary>
        /// <param name="workSchedules"></param>
        /// <returns></returns>
        public async Task<bool> AddWorkSchedulesAsync(List<WorkScheduleDto> workSchedules)
        {
            try
            {
                foreach (var dto in workSchedules)
                {
                    // Проверка на наличие графика работы у пользователя в указанный день
                    var existingWorkSchedule = await _primeContext.WorkSchedules.FirstOrDefaultAsync(ws => ws.UserID == dto.UserID && ws.ScheduleDate.Date == dto.ScheduleDate.Date);

                    if (existingWorkSchedule != null)
                    {
                        _primeContext.WorkSchedules.Remove(existingWorkSchedule); // Удаление существующего графика работы
                    }

                    var workScheduleEntity = new WorkSchedule
                    {
                        UserID = dto.UserID,
                        ScheduleDate = dto.ScheduleDate,
                        BeginTime = dto.BeginTime,
                        EndTime = dto.EndTime
                    };

                    _primeContext.WorkSchedules.Add(workScheduleEntity);
                }

                await _primeContext.SaveChangesAsync();

                return true;
            }
            catch (Exception ex)
            {
                // Обработка ошибки
                return false;
            }
        }

        //////Управление записями
        public async Task CreateRecordAsync(RecordDto recordDto)
        {
            try
            {
                var doctor = await _primeContext.Users.FindAsync(recordDto.DoctorID);
                var patient = await _primeContext.PatientCards.FindAsync(recordDto.PatientId);
                var service = await _primeContext.LocalServices.FindAsync(recordDto.ServiceID);

                if (doctor == null || patient == null || service == null)
                {
                    throw new Exception("Doctor, patient or service not found");
                }

                var record = new Record
                {
                    DoctorID = recordDto.DoctorID,
                    Doctor = doctor,
                    PatientID = recordDto.PatientId,
                    Patient = patient,
                    ServiceID = recordDto.ServiceID,
                    Service = service,
                    AppoinmentDate = recordDto.AppointmentDate,
                    BeginTime = recordDto.BeginTime,
                    EndTime = recordDto.EndTime,
                    Notes = recordDto.Notes,
                    IsActual = true
                };

                _primeContext.Records.Add(record);
                await _primeContext.SaveChangesAsync();
            }
            catch
            {
            }
        }

        public async Task<bool> UpdateRecordAsync(int recordId, RecordDto recordDto)
        {
            try
            {
                var record = await _primeContext.Records.FirstOrDefaultAsync(r => r.RecordID == recordId);
                if (record == null)
                {
                    return false; // Запись не найдена
                }

                var doctor = await _primeContext.Users.FindAsync(recordDto.DoctorID);
                var patient = await _primeContext.PatientCards.FindAsync(recordDto.PatientId);
                var service = await _primeContext.LocalServices.FindAsync(recordDto.ServiceID);

                if (doctor == null || patient == null || service == null)
                {
                    throw new Exception("Doctor, patient or service not found");
                }

                record.Doctor = doctor;
                record.Patient = patient;
                record.Service = service;

                record.DoctorID = recordDto.DoctorID;
                record.PatientID = recordDto.PatientId;
                record.AppoinmentDate = recordDto.AppointmentDate;
                record.BeginTime = recordDto.BeginTime;
                record.EndTime = recordDto.EndTime;
                record.Notes = recordDto.Notes;

                _primeContext.Records.Update(record);
                await _primeContext.SaveChangesAsync();
                return true;
            }
            catch
            {
                // Обработка ошибки
                return false;
            }
        }

        public async Task<bool> DeleteRecordAsyncс(int recordId)
        {
            try
            {
                var record = await _primeContext.Records.FirstOrDefaultAsync(r => r.RecordID == recordId);
                if (record == null)
                {
                    return false; // Запись не найдена
                }

                _primeContext.Records.Remove(record);
                await _primeContext.SaveChangesAsync();
                return true;
            }
            catch
            {
                // Обработка ошибки
                return false;
            }
        }

        public async Task<List<Record>> GetRecordsByDoctorIdAsync(int doctorId)
        {
            var today = DateTime.Today;
            return await _primeContext.Records
                .Include(r => r.Doctor)
                .Include(r => r.Patient)
                .Include(r => r.Service)
                .Where(r => r.DoctorID == doctorId && r.IsActual == true && r.AppoinmentDate == today)
                .ToListAsync();
        }

        public async Task<List<Record>> GetRecordsByPatientIdAsync(int patientId)
        {
            var today = DateTime.Today;
            return await _primeContext.Records
                .Include(r => r.Doctor)
                .Include(r => r.Patient)
                .Include(r => r.Service)
                .Where(r => r.PatientID == patientId && r.IsActual == true && r.AppoinmentDate >= today)
                .ToListAsync();
        }
        








        public async Task<RecordDto> GetRecordByIdAsync(int recordId)
        {
            var record = await _primeContext.Records.FirstOrDefaultAsync(r => r.RecordID == recordId);
            if (record == null)
            {
                return null; // Запись не найдена
            }

            return new RecordDto
            {
                DoctorID = record.DoctorID,
                PatientId = record.PatientID,
                ServiceID = record.ServiceID,
                AppointmentDate = record.AppoinmentDate,
                BeginTime = record.BeginTime,
                EndTime = record.EndTime,
                Notes = record.Notes
            };
        }

        public async Task<List<PerformedProcedure>> GetPerformedProceduresByPatientIdAsync(int patientId)
        {
            return await _primeContext.PerformedProcedures
                .Include(p => p.Doctor)
                .Include(p => p.Patient)
                .Include(p => p.Service)
                .Where(p => p.PatientId == patientId)
                .ToListAsync();
        }


        ////////////
        public async Task<List<RecordDTO>> GetRecordsAsync()
        {
            var records = await _primeContext.Records.ToListAsync();

            var recordDtos = records.Select(record => new RecordDTO
            {
                RecordID = record.RecordID,
                DoctorID = record.DoctorID,
                PatientID = record.PatientID,
                ServiceID = record.ServiceID,
                AppoinmentDate = record.AppoinmentDate,
                BeginTime = record.BeginTime,
                EndTime = record.EndTime,
                Notes = record.Notes,
                IsActual = record.IsActual
            }).ToList();

            return recordDtos;
        }

        public async Task<RecordDTO> CreateRecordAsync(RecordDTO recordDto)
        {
            var doctor = await _primeContext.Users.FindAsync(recordDto.DoctorID);
            if (doctor == null)
            {
                throw new ArgumentException("Invalid DoctorID");
            }

            var patient = await _primeContext.PatientCards.FindAsync(recordDto.PatientID);
            if (patient == null)
            {
                throw new ArgumentException("Invalid PatientID");
            }

            var service = await _primeContext.LocalServices.FindAsync(recordDto.ServiceID);
            if (service == null)
            {
                throw new ArgumentException("Invalid ServiceID");
            }

            var record = new Record
            {
                DoctorID = recordDto.DoctorID,
                Doctor = doctor,
                PatientID = recordDto.PatientID,
                Patient = patient,
                ServiceID = recordDto.ServiceID,
                Service = service,
                AppoinmentDate = recordDto.AppoinmentDate,
                BeginTime = recordDto.BeginTime,
                EndTime = recordDto.EndTime,
                Notes = recordDto.Notes,
                IsActual = recordDto.IsActual
            };

            _primeContext.Records.Add(record);
            await _primeContext.SaveChangesAsync();

            recordDto.RecordID = record.RecordID;
            return recordDto;
        }


        public async Task<List<RecordDTO>> GetRecordsByDoctorIdAsync2(int doctorId)
        {
            var records = await _primeContext.Records
                .Where(r => r.DoctorID == doctorId)
                .ToListAsync();

            return records.Select(record => new RecordDTO
            {
                RecordID = record.RecordID,
                DoctorID = record.DoctorID,
                PatientID = record.PatientID,
                ServiceID = record.ServiceID,
                AppoinmentDate = record.AppoinmentDate,
                BeginTime = record.BeginTime,
                EndTime = record.EndTime,
                Notes = record.Notes,
                IsActual = record.IsActual
            }).ToList();
        }



        public async Task<bool> DeleteRecordAsync(int recordId)
        {
            var record = await _primeContext.Records.FindAsync(recordId);
            if (record == null)
            {
                return false;
            }

            _primeContext.Records.Remove(record);
            await _primeContext.SaveChangesAsync();

            return true;
        }

        public async Task<PatientCard> CreatePatientAsync(PatientCard patient)
        {
            _primeContext.PatientCards.Add(patient);
            await _primeContext.SaveChangesAsync();
            return patient;
        }

        public async Task<PatientCard> GetPatientByIdAsync2(int id)
        {
            return await _primeContext.PatientCards.FindAsync(id);
        }


    }
}
