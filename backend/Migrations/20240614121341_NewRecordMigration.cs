using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace projektServer.Migrations
{
    /// <inheritdoc />
    public partial class NewRecordMigration : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PatientLastName",
                table: "Records");

            migrationBuilder.DropColumn(
                name: "PatientName",
                table: "Records");

            migrationBuilder.DropColumn(
                name: "PatientPhone",
                table: "Records");

            migrationBuilder.AddColumn<int>(
                name: "PatientID",
                table: "Records",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateIndex(
                name: "IX_Records_PatientID",
                table: "Records",
                column: "PatientID");

            migrationBuilder.AddForeignKey(
                name: "FK_Records_PatientCards_PatientID",
                table: "Records",
                column: "PatientID",
                principalTable: "PatientCards",
                principalColumn: "PatientID",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Records_PatientCards_PatientID",
                table: "Records");

            migrationBuilder.DropIndex(
                name: "IX_Records_PatientID",
                table: "Records");

            migrationBuilder.DropColumn(
                name: "PatientID",
                table: "Records");

            migrationBuilder.AddColumn<string>(
                name: "PatientLastName",
                table: "Records",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "PatientName",
                table: "Records",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "PatientPhone",
                table: "Records",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }
    }
}
