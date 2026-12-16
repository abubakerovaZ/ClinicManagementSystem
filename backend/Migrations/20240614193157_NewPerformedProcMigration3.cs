using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace projektServer.Migrations
{
    /// <inheritdoc />
    public partial class NewPerformedProcMigration3 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<TimeSpan>(
                name: "PerformedTime",
                table: "PerformedProcedures",
                type: "time",
                nullable: false,
                defaultValue: new TimeSpan(0, 0, 0, 0, 0));

            migrationBuilder.AddColumn<int>(
                name: "ServicePrice",
                table: "PerformedProcedures",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PerformedTime",
                table: "PerformedProcedures");

            migrationBuilder.DropColumn(
                name: "ServicePrice",
                table: "PerformedProcedures");
        }
    }
}
