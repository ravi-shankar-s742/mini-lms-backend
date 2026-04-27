import "dotenv/config";
import app from "./app";


const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

/*
Handle server startup errors
*/
server.on("error", (error: any) => {
  console.error("Server error:", error.message);
  process.exit(1);
});

/*
Handle all unexpected crashes
*/
process.on("uncaughtException", handleError);
process.on("unhandledRejection", handleError);

function handleError(error: any) {
  console.error("Unexpected error:", error);
  process.exit(1);
}