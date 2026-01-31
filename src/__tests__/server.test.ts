import { db } from "../config/db";
import { connectDB } from "../server";

jest.mock("../config/db");

describe("connectDB", () => {
  test("should handle database connection", async () => {
    jest
      .spyOn(db, "authenticate")
      .mockRejectedValueOnce(new Error("Hubo un error al connectar a la DB"));
    const conseleSpy = jest.spyOn(console, "log");
    await connectDB();
    expect(conseleSpy).toHaveBeenCalledWith(
      expect.stringContaining("Hubo un error al connectar a la DB"),
    );
  });
});
