import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")
MONGO_DATABASE = os.getenv("MONGO_DATABASE")

client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)

db = client[MONGO_DATABASE]


def check_database_connection():
    try:
        client.admin.command("ping")
        return True
    except Exception as error:
        print(f"MongoDB connection error: {error}")
        return False