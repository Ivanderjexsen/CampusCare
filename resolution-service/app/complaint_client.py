import os
import requests
from dotenv import load_dotenv

load_dotenv()

COMPLAINT_SERVICE_URL = os.getenv(
    "COMPLAINT_SERVICE_URL",
    "http://localhost:8000/api"
)


def update_complaint_status(complaint_id, status, staff_id, staff_name):
    url = f"{COMPLAINT_SERVICE_URL}/complaints/{complaint_id}/status"

    payload = {
        "status": status,
        "staff_id": staff_id,
        "staff_name": staff_name
    }

    try:
        response = requests.patch(
            url,
            json=payload,
            timeout=5
        )

        response.raise_for_status()
        return response.json()

    except requests.exceptions.Timeout:
        raise Exception("Complaint Service mengalami timeout")

    except requests.exceptions.ConnectionError:
        raise Exception("Complaint Service tidak dapat dihubungi")

    except requests.exceptions.HTTPError:
        try:
            error_data = response.json()
            raise Exception(error_data.get(
                "message",
                "Gagal memperbarui status pengaduan"
            ))
        except ValueError:
            raise Exception("Respons Complaint Service tidak valid")