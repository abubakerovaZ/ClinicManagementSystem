using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace projektServer.Migrations
{
    /// <inheritdoc />
    public partial class UpdateRecordModel : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsActive",
                table: "Records");

            migrationBuilder.RenameColumn(
                name: "DeseaseDop",
                table: "Records",
                newName: "Notes");

            migrationBuilder.RenameColumn(
                name: "CreatedOn",
                table: "Records",
                newName: "AppointmentDate");

            migrationBuilder.AddColumn<TimeSpan>(
                name: "BeginTime",
                table: "Records",
                type: "time",
                nullable: true);

            migrationBuilder.AddColumn<TimeSpan>(
                name: "EndTime",
                table: "Records",
                type: "time",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "BeginTime",
                table: "Records");

            migrationBuilder.DropColumn(
                name: "EndTime",
                table: "Records");

            migrationBuilder.RenameColumn(
                name: "Notes",
                table: "Records",
                newName: "DeseaseDop");

            migrationBuilder.RenameColumn(
                name: "AppointmentDate",
                table: "Records",
                newName: "CreatedOn");

            migrationBuilder.AddColumn<bool>(
                name: "IsActive",
                table: "Records",
                type: "bit",
                nullable: false,
                defaultValue: false);
        }
    }
}
