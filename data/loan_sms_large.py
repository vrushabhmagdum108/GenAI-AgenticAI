"""Smart Loan Approval System - about 400 unique bank SMS for Module 4 (Deep Learning).
Real bank and fraud SMS follow templates, so we generate realistic variations."""
import random

_rng = random.Random(42)
_amounts = ["5000", "10000", "25000", "50000", "1 lakh", "2 lakh", "5 lakh", "10 lakh"]
_emis = ["4500", "8200", "12500", "16607", "21000", "32989"]
_ids = ["ln7002", "ln8121", "ln4410", "ln9935", "ln1207"]
_days = ["1st", "5th", "10th", "15th", "20th", "25th"]
_loans = ["home", "personal", "car", "education", "gold"]
_links = ["bit.ly/ln24", "tinyurl.com/kyc9", "loan-offer.xyz", "secure-kyc.top"]
_urgent = ["urgent", "immediately", "today only", "within 2 hours", "now"]

_fraud = [
    "congratulations you won a pre approved {loan} loan of {amt} click {link} {urg}",
    "your account will be blocked {urg} update kyc at {link}",
    "share your otp to receive your {loan} loan of {amt} {urg}",
    "pay processing fee of rs 999 to unlock your {amt} loan {urg}",
    "get instant loan of {amt} without documents call now {urg}",
    "lucky winner your {amt} loan waiver is ready claim at {link}",
    "kyc expired click {link} {urg} to avoid account block",
    "zero interest {loan} loan of {amt} click {link} to claim",
    "send your card pin to get {amt} cashback {urg}",
    "verify your account {urg} by clicking {link} or lose {amt}",
]
_genuine = [
    "your emi of rs {emi} for loan {id} has been debited",
    "your {loan} loan application {id} is under review",
    "emi of rs {emi} is due on {day} please keep sufficient balance",
    "your {loan} loan of {amt} has been sanctioned visit branch to sign",
    "thank you for paying rs {emi} towards loan {id}",
    "reminder emi of rs {emi} will be auto debited on {day}",
    "documents verified for your {loan} loan application {id}",
    "your {loan} loan {id} has been disbursed successfully",
    "interest certificate for loan {id} is available in net banking",
    "your loan {id} statement is ready in net banking",
]

def _fill(t):
    return t.format(loan=_rng.choice(_loans), amt=_rng.choice(_amounts), link=_rng.choice(_links),
                    urg=_rng.choice(_urgent), emi=_rng.choice(_emis), id=_rng.choice(_ids), day=_rng.choice(_days))

texts, labels, _seen = [], [], set()
for _ in range(30):
    for t, y in [(t, 1) for t in _fraud] + [(t, 0) for t in _genuine]:   # 1 = fraud, 0 = genuine
        sms = _fill(t)
        if sms not in _seen:                         # keep only unique messages
            _seen.add(sms); texts.append(sms); labels.append(y)
