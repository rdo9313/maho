accounts = [{"email": "falcsmike7@gmail.com", "password": "test123", "ticket": "member"},
          {"email": "dkcampmagic@gmail.com", "password": "1234", "ticket": "day_visitor"},
          {"email": "brian@gmail.com", "password": "longball", "ticket": "day_visitor"}]

def sign_in(email, password):
    for account in accounts:
        if account.get("email") == email and account.get("password") == password:
            return {"email": email, "ticket": account.get("ticket")}

    return None

def welcome(email, password):
    account = sign_in(email, password)
    if (account is None):
        return "Please sign in"

    return f"Welcome! You are a {account["ticket"]}!"

print(welcome("falcsmike7@gmail.com", "hi"))
print(welcome("falcsmike7@gmail.com", "test123"))