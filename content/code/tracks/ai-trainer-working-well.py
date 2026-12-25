# The advertised rate is not what you keep. Use your own numbers.
def real_rate(hourly, paid_hours, unpaid_hours, fee_rate, tax_rate):
    income = hourly * paid_hours
    kept = income * (1 - fee_rate) * (1 - tax_rate)
    return kept / (paid_hours + unpaid_hours)

# Example only: 30 per hour, 20 paid hours, 6 unpaid hours of tests and
# reading guidelines, 2% lost in transfers, 15% set aside for tax.
print(round(real_rate(30, 20, 6, 0.02, 0.15), 2))      # 19.22
