import sqlite3
import pandas as pd

conn = sqlite3.connect("../database/sql/vizyon.db")

# load data
universities = pd.read_csv("../database/cleaned_csv/universities_clean.csv")
programs = pd.read_csv("../database/cleaned_csv/programs_clean.csv")
scholarships = pd.read_csv("../database/cleaned_csv/scholarships_clean.csv")

# CLEAN columns
universities.columns = universities.columns.str.strip().str.lower()
programs.columns = programs.columns.str.strip().str.lower()
scholarships.columns = scholarships.columns.str.strip().str.lower()

# REMOVE duplicate columns (FIX ERROR)
universities = universities.loc[:, ~universities.columns.duplicated()]
programs = programs.loc[:, ~programs.columns.duplicated()]
scholarships = scholarships.loc[:, ~scholarships.columns.duplicated()]

# DEBUG
print("Programs columns:", programs.columns.tolist())

# INSERT INTO DB
universities.to_sql("universities", conn, if_exists="replace", index=False)
programs.to_sql("programs", conn, if_exists="replace", index=False)
scholarships.to_sql("scholarships", conn, if_exists="replace", index=False)

print("DATABASE CREATED ✔")

conn.close()