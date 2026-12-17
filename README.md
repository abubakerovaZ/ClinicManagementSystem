# Система управления клиникой

Веб-приложение для работы с пациентами, записями на приём, расписаниями врачей, протоколами консультаций, процедурами и отчётами. Интерфейс организован по рабочим ролям администратора, врача и менеджера.

| Компонент | Назначение |
|---|---|
| [`backend/`](backend/) | ASP.NET Core 8 Web API. Контроллеры, бизнес-логика, Entity Framework Core и миграции SQL Server. |
| [`frontend/`](frontend/) | Клиент React. Формы, календари, карточки пациентов и графики. |
| [`ClinicManagementSystem.sln`](ClinicManagementSystem.sln) | Решение Visual Studio для серверной части. |

## Интерфейс

На скриншоте показана форма создания амбулаторной карты пациента.

![Форма редактирования амбулаторной карты пациента](docs/screenshots/patient_AC_.jpg)

[Скачать руководство пользователя со скриншотами (Word)](docs/user-guide.docx)

## Локальный запуск на Windows

Понадобятся .NET 8 SDK, Node.js с npm и доступ к SQL Server. Для работы с пациентами и для входа нужна база, подготовленная для этого проекта, с необходимыми таблицами и учётными записями.

В первом окне PowerShell из корня проекта настрой подключение к своей базе и запусти API:

```powershell
$env:ConnectionStrings__PrimeContext = '<строка подключения к вашей базе SQL Server>'
dotnet dev-certs https --trust
dotnet run --project .\backend\ClinicManagement.Api.csproj --launch-profile https
```

Swagger доступен по адресу [https://localhost:7276/swagger](https://localhost:7276/swagger).

Во втором окне PowerShell из корня проекта:

```powershell
cd frontend
npm ci --legacy-peer-deps
npm start
```

Клиент открывается на [http://localhost:3000](http://localhost:3000). По умолчанию он обращается к API на `https://localhost:7276`. Для другого адреса создай файл `frontend/.env.local` по примеру [`frontend/.env.example`](frontend/.env.example).

### Запуск через Visual Studio

Открой `ClinicManagementSystem.sln` и выбери профиль **IIS Express**. В этом профиле Swagger открывается по адресу [https://localhost:44317/swagger](https://localhost:44317/swagger). Чтобы клиент обращался к этому API, укажи в `frontend/.env.local` строку `REACT_APP_BASE_URL=https://localhost:44317` и запусти клиент заново.

Для локального подключения в режиме Development можно создать `backend/appsettings.Local.json` со своей строкой подключения:

```json
{
  "ConnectionStrings": {
    "PrimeContext": "<строка подключения к вашей базе SQL Server>"
  }
}
```

## База данных

Миграции Entity Framework Core в [`backend/Migrations/`](backend/Migrations/) описывают структуру SQL Server. Репозиторий предназначен для демонстрации исходного кода. Для проверки сценариев входа и работы с карточками нужна тестовая база с вымышленными данными и учётными записями. Локальные настройки подключения хранятся вне репозитория.

## Известные ограничения

Экраны календаря и очереди содержат обращения к `/api/Patients` и `/api/Patients/Search`. В данной копии API этих маршрутов нет. Основные клиентские запросы к группам `Users`, `Admins`, `Doctor`, `Manager` и `PatientAttendance` соответствуют контроллерам сервера.
