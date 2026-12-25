# Score the result, in parts, from things you can check.
import json

def reward(output, order):
    try:
        reply = json.loads(output)
    except json.JSONDecodeError:
        return 0.0, {"valid": 0.0}
    if not isinstance(reply, dict):
        return 0.0, {"valid": 0.0}
    parts = {
        "valid": 0.1,
        "right_order": 0.3 * (reply.get("order_id") == order["id"]),
        "right_amount": 0.6 * (reply.get("refund") == order["paid"]),
    }
    return round(sum(parts.values()), 2), parts

order = {"id": "A7", "paid": 40}
print(reward("I refunded it!", order)[0])                        # 0.0
print(reward('{"order_id": "A7", "refund": 400}', order)[0])     # 0.4
print(reward('{"order_id": "A7", "refund": 40}', order)[0])      # 1.0
