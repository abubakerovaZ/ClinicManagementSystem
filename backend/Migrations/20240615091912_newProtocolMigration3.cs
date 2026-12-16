using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace projektServer.Migrations
{
    /// <inheritdoc />
    public partial class newProtocolMigration3 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ImageUrl",
                table: "ConsultationRecords");

            migrationBuilder.AddColumn<string>(
                name: "Color",
                table: "TreatmentServices",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Points",
                table: "TreatmentServices",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Color",
                table: "TreatmentServices");

            migrationBuilder.DropColumn(
                name: "Points",
                table: "TreatmentServices");

            migrationBuilder.AddColumn<string>(
                name: "ImageUrl",
                table: "ConsultationRecords",
                type: "nvarchar(max)",
                nullable: true);
        }
    }
}
