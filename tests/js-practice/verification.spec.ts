import { test, expect } from "@playwright/test";

const approveMessage = "Ви можете голосувати.";
const declineMessage = "Ви ще не можете голосувати.";
const errorMessage = "Enter the right age value";

let verificationTable = [
  { age: 15, message: declineMessage },
  { age: 10, message: declineMessage },
  { age: 17, message: declineMessage },
  { age: 18, message: approveMessage },
  { age: 19, message: approveMessage },
  { age: NaN, message: errorMessage },
  { age: 30, message: approveMessage },
  { age: -18, message: errorMessage },
  { age: 0, message: declineMessage },
  { age: null, message: errorMessage },
  { age: 5.78, message: errorMessage },
  { age: 17.88, message: errorMessage },
  { age: "n18", message: errorMessage },
  { age: Infinity, message: errorMessage },
];

function ageVerified(age: any) {
  if (typeof age !== "number" || !Number.isSafeInteger(age) || age < 0) {
    return errorMessage;
  }
  if (age >= 18) {
    return approveMessage;
  }
  if (age < 18) {
    return declineMessage;
  } else return errorMessage;
}

for (let i = 0; i < verificationTable.length; i++) {
  test("verify the age " + verificationTable[i].age, () => {
    expect(ageVerified(verificationTable[i].age)).toBe(
      verificationTable[i].message,
    );
  });
}
