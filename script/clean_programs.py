import pandas as pd

df1 = pd.read_csv("../database/raw_csv/Turkey_Masters_Programmes.csv")
df2 = pd.read_csv("../database/raw_csv/turkey_masters.csv")

df = pd.concat([df1, df2], ignore_index=True)

df.columns = df.columns.str.strip().str.lower().str.replace(" ", "_")

df = df.drop_duplicates()
df = df.dropna(how="all")

# SAFE CLEANING (FIXED)
for col in df.columns:
    if df[col].dtype == "object":
        df[col] = df[col].astype(str).map(lambda x: x.strip() if isinstance(x, str) else x)

# ensure country
df["country"] = df.get("country", "Turkey")

output_path = "../database/cleaned_csv/programs_clean.csv"
df.to_csv(output_path, index=False, encoding="utf-8-sig")

print("Programs cleaned:", len(df))
print("Saved ✔")