# Turn a bad request into advice the model can use.
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

def check_zone(name):
    try:
        ZoneInfo(name)
        return f"ok: {name}"
    except (ZoneInfoNotFoundError, ValueError):
        return (f"Unknown timezone '{name}'. "
                "Use a name such as Asia/Kolkata or Europe/London.")

print(check_zone("Asia/Kolkata"))
print(check_zone("Indore time"))
