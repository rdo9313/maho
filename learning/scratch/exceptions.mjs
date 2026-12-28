function openGate(fare) {
  if (fare >= 150) {
    return "Gate open";
  }

  throw new Error("Fare is too low");
}

try {
  console.log(openGate(200));
  console.log(openGate(90));
  console.log("Boarding");
} catch (error) {
  console.log(error.message);
}

console.log("Next passenger");