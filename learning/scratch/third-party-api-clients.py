import os

os.environ["TRAIN_KEY"] = "demo-123"   # pretend this was set outside the code

class TrainClient:
    def __init__(self, address, key):
        if key != "demo-123":
            raise PermissionError("The train service refused that key")
        self.address = address

    def next_train(self, station):
        return {"station": station, "leaves": "09:42"}

train = TrainClient("https://trains.example", os.environ["TRAIN_KEY"])
answer = train.next_train("Kyoto")
print(answer["leaves"])