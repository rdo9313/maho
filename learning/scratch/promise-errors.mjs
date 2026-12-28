async function nextTrain(line) {
  if (line === "Ginza") {
    return "09:30";
  }

  throw new Error("No such line");
}

async function main() {
  try {
    console.log(await nextTrain("Purple"));
    console.log(await nextTrain("Ginza"));
  } catch (error) {
    console.log(error.message);
  }

  console.log("Board closed");
}

main();
