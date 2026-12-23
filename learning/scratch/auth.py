guests = [{"name": "Ryan", "door_code": 2899, "room": "standard"},
          {"name": "David", "door_code": 3400, "room": "garden"},
          {"name": "Brian", "door_code": 5033, "room": "garden"}]

def check_in(name, code):
    for guest in guests:
        if guest.get("name").lower() == name.lower() and guest.get("door_code") == code:
            return guest.get("room")

    return None

print(check_in("Ryan", 2899))
print(check_in("David", 1111))
print(check_in("Taro", 2899))
