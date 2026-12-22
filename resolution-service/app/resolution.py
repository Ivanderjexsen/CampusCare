from datetime import datetime, timezone
from bson import ObjectId
from app.database import db


resolution_collection = db["resolutions"]


def create_resolution(data):
    resolution = {
        "complaint_id": data["complaint_id"],
        "response": data["response"],
        "follow_up": data.get("follow_up", ""),
        "staff_id": data["staff_id"],
        "staff_name": data["staff_name"],
        "created_at": datetime.now(timezone.utc)
    }

    result = resolution_collection.insert_one(resolution)

    resolution["_id"] = str(result.inserted_id)

    return resolution


def get_resolutions_by_complaint(complaint_id):
    resolutions = resolution_collection.find(
        {"complaint_id": complaint_id}
    ).sort("created_at", 1)

    result = []

    for resolution in resolutions:
        resolution["_id"] = str(resolution["_id"])
        result.append(resolution)

    return result