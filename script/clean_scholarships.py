import pandas as pd

# load dataset
df = pd.read_csv("../database/raw_csv/scholarships.csv")

# clean column names
df.columns = df.columns.str.strip().str.lower().str.replace(" ", "_")

# remove empty rows
df = df.dropna(how="all")

# standardize text columns
for col in df.select_dtypes(include="object").columns:
    df[col] = df[col].astype(str).str.strip()

# ensure country consistency
if "country" in df.columns:
    df["country"] = df["country"].fillna("Turkey")

# clean amount (optional numeric fix)
if "amount" in df.columns:
    df["amount"] = df["amount"].astype(str).str.replace(",", "").str.strip()

# clean deadline format (basic cleanup)
if "deadline" in df.columns:
    df["deadline"] = df["deadline"].astype(str).str.strip()

# remove duplicates
df = df.drop_duplicates()

# save cleaned file
output_path = "../database/cleaned_csv/scholarships_clean.csv"
df.to_csv(output_path, index=False, encoding="utf-8-sig")

print("Scholarships cleaned:", len(df))
print("Saved ✔")