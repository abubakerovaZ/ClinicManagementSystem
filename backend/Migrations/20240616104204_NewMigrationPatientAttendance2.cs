using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace projektServer.Migrations
{
    /// <inheritdoc />
    public partial class NewMigrationPatientAttendance2 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PatientName",
                table: "PatientAttendances");

            migrationBuilder.DropColumn(
                name: "PatientPhone",
                table: "PatientAttendances");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "PatientName",
                table: "PatientAttendances",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "PatientPhone",
                table: "PatientAttendances",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }
    }
}
