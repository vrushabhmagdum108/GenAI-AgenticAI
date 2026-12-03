"""Smart Loan Approval System - sample data for Module 3 (Machine Learning for NLP)."""

fraud = [
    "congratulations you won a pre approved loan of 5 lakh click link now",
    "urgent your account will be blocked update kyc at this link",
    "get instant loan without documents call now limited offer",
    "you have won cash prize claim now by sharing otp",
    "your loan is approved pay processing fee to receive amount",
    "free credit card offer click here to apply now",
    "dear customer share your otp to stop account suspension",
    "lowest interest loan offer only today click to claim",
    "win iphone by applying for personal loan today",
    "kyc expired click link immediately to avoid block",
    "instant cash loan approval in 5 minutes no cibil check",
    "pay rs 999 to unlock your pre approved loan",
    "your card is blocked call this number and share pin",
    "exclusive offer zero interest loan click now",
    "claim your refund by entering card details on this link",
    "limited time offer get loan without salary slip apply now",
    "your account will be closed today verify by clicking link",
    "lucky winner selected for free loan waiver click here",
    "send otp to receive your loan amount instantly",
    "double your money scheme invest now and get free loan",
]

genuine = [
    "your emi of rs 16607 has been debited from your account",
    "your loan application ln7002 is under review",
    "your home loan has been approved visit branch to sign documents",
    "emi due on 5th please keep sufficient balance",
    "your loan account statement for march is ready in net banking",
    "thank you for your payment of rs 16607 towards loan",
    "your personal loan interest rate has been revised to 11 percent",
    "document verification completed for your loan application",
    "your car loan has been disbursed to the dealer account",
    "reminder your emi will be auto debited tomorrow",
    "we have received your loan application and will update you soon",
    "your loan has been closed successfully no dues certificate sent",
    "interest certificate for tax filing is available in net banking",
    "your cibil score has been fetched for loan processing",
    "your request for loan top up has been registered",
    "emi bounce charges applied due to insufficient balance",
    "your loan sanction letter has been emailed to you",
    "kyc verification successful for your account",
    "branch visit scheduled for your home loan documents on monday",
    "your prepayment of rs 50000 has been credited to loan account",
]

texts = fraud + genuine
labels = ["fraud"] * len(fraud) + ["genuine"] * len(genuine)

complaints = [
    "emi deducted twice this month",
    "extra emi debited from my account",
    "emi amount deducted wrongly from savings",
    "auto debit of emi failed but charges applied",
    "double emi deduction in my account",
    "loan application pending for weeks",
    "no update on my loan approval",
    "loan status not changing in the app",
    "my application is still under review",
    "waiting for loan approval since last month",
    "interest rate increased without notice",
    "high interest charged on personal loan",
    "interest rate is higher than promised",
    "floating interest rate changed suddenly",
    "bank increased my loan interest rate",
]
complaint_groups = ["emi"] * 5 + ["status"] * 5 + ["interest"] * 5
