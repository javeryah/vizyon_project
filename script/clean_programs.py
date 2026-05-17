import pandas as pd

# load both files
df1 = pd.read_csv("../database/raw_csv/Turkey_Masters_Programmes.csv")
df2 = pd.read_csv("../database/raw_csv/turkey_masters.csv")

# merge them
df = pd.concat([df1, df2], ignore_index=True)

# clean column names
df.columns = df.columns.str.strip()

# remove duplicates
df = df.drop_duplicates()

# remove empty rows
df = df.dropna(how="all")

# standardize text columns
for col in df.select_dtypes(include="object"):
    df[col] = df[col].astype(str).str.strip()

# ensure country is consistent
df["country"] = "Turkey"

# save cleaned dataset
output_path = "../database/cleaned_csv/programs_clean.csv"
df.to_csv(output_path, index=False, encoding="utf-8-sig")

print("Programs cleaned:", len(df))
print("Saved ✔")