import pandas as pd
import os
import glob

# Input folder
input_folder = "../raw_csv"

# Output folder
output_folder = "../database/cleaned_csv"
os.makedirs(output_folder, exist_ok=True)

# Get all CSV files
csv_files = glob.glob(os.path.join(input_folder, "*.csv"))

for file in csv_files:
    print(f"Processing: {file}")

    df = pd.read_csv(file)

    # 1. remove duplicates
    if "university_name" in df.columns:
        df = df.drop_duplicates(subset=["university_name"])
    elif "name" in df.columns:
        df = df.drop_duplicates(subset=["name"])
    else:
        df = df.drop_duplicates()

    # 2. clean text
    for col in df.select_dtypes(include="object"):
        df[col] = df[col].astype(str).str.strip()

    # 3. fix country
    df["country"] = "Turkey"

    # 4. remove empty rows
    df = df.dropna(how="all")

    # 5. save output with same name
    filename = os.path.basename(file)
    output_path = os.path.join(output_folder, f"cleaned_{filename}")

    df.to_csv(output_path, index=False, encoding="utf-8-sig")

    print(f"Saved: cleaned_{filename} | Rows: {len(df)}")

print("ALL FILES CLEANED SUCCESSFULLY")