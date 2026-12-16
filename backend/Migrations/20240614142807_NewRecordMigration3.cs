using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace projektServer.Migrations
{
    public partial class NewRecordMigration3 : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // Условная проверка существования столбца перед переименованием
            migrationBuilder.Sql(@"
                IF COL_LENGTH('Records', 'AppointmentDate') IS NOT NULL
                BEGIN
                    EXEC sp_rename 'Records.AppointmentDate', 'AppoinmentDate', 'COLUMN'
                END
            ");

            migrationBuilder.AddColumn<bool>(
                name: "IsActual",
                table: "Records",
                type: "bit",
                nullable: false,
                defaultValue: false);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsActual",
                table: "Records");

            // Условная проверка существования столбца перед переименованием
            migrationBuilder.Sql(@"
                IF COL_LENGTH('Records', 'AppoinmentDate') IS NOT NULL
                BEGIN
                    EXEC sp_rename 'Records.AppoinmentDate', 'AppointmentDate', 'COLUMN'
                END
            ");
        }
    }
}