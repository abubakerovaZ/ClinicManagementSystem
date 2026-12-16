using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace projektServer.Migrations
{
    /// <inheritdoc />
    public partial class NewMigration1 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Recognitions",
                columns: table => new
                {
                    ID = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    RecognitionName = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Recognitions", x => x.ID);
                });

            migrationBuilder.CreateTable(
                name: "PatientRecognitions",
                columns: table => new
                {
                    ID = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    PatientID = table.Column<int>(type: "int", nullable: false),
                    RecognitionID = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PatientRecognitions", x => x.ID);
                    table.ForeignKey(
                        name: "FK_PatientRecognitions_PatientCards_PatientID",
                        column: x => x.PatientID,
                        principalTable: "PatientCards",
                        principalColumn: "PatientID",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_PatientRecognitions_Recognitions_RecognitionID",
                        column: x => x.RecognitionID,
                        principalTable: "Recognitions",
                        principalColumn: "ID",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_PatientRecognitions_PatientID",
                table: "PatientRecognitions",
                column: "PatientID");

            migrationBuilder.CreateIndex(
                name: "IX_PatientRecognitions_RecognitionID",
                table: "PatientRecognitions",
                column: "RecognitionID");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "PatientRecognitions");

            migrationBuilder.DropTable(
                name: "Recognitions");
        }
    }
}
