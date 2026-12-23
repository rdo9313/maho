import hmac

SECRET = b"only-the-park-knows"

def seal(text):
    return hmac.new(SECRET, text.encode(), "sha256").hexdigest()[:8]

def issue_pass(traveler_name):
    return f"{traveler_name}.{seal(traveler_name)}"

def check_pass(pass_name):
    traveler, code = pass_name.split(".")
    return traveler if code == seal(traveler) else None

ryan = issue_pass("ryan")

print(check_pass(ryan))
print(check_pass(ryan.replace("ryan", "david")))
