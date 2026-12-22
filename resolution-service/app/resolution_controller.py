from flask import request, jsonify
from app.resolution import (
    create_resolution,
    get_resolutions_by_complaint
)
from app.complaint_client import update_complaint_status
from app.event_producer import publish_complaint_resolved


def create_resolution_controller():
    data = request.get_json()

    if not data:
        return jsonify({
            "success": False,
            "message": "Request body tidak boleh kosong"
        }), 400

    required_fields = [
        "complaint_id",
        "response",
        "staff_id",
        "staff_name"
    ]

    for field in required_fields:
        if not data.get(field):
            return jsonify({
                "success": False,
                "message": f"{field} wajib diisi"
            }), 400

    resolution = create_resolution(data)

    return jsonify({
        "success": True,
        "message": "Respons pengaduan berhasil disimpan",
        "data": resolution
    }), 201


def get_resolutions_controller(complaint_id):
    resolutions = get_resolutions_by_complaint(complaint_id)

    return jsonify({
        "success": True,
        "data": resolutions
    }), 200


def update_complaint_status_controller(complaint_id):
    data = request.get_json()

    if not data:
        return jsonify({
            "success": False,
            "message": "Request body tidak boleh kosong"
        }), 400

    required_fields = ["status", "staff_id", "staff_name"]

    for field in required_fields:
        if data.get(field) is None or data.get(field) == "":
            return jsonify({
                "success": False,
                "message": f"{field} wajib diisi"
            }), 400

    try:
        status = data["status"]

        if status == "diproses":
            result = update_complaint_status(
                complaint_id=complaint_id,
                status=status,
                staff_id=data["staff_id"],
                staff_name=data["staff_name"]
            )

            return jsonify({
                "success": True,
                "message": "Status pengaduan berhasil diperbarui",
                "data": result
            }), 200

        elif status == "selesai":
            event_data = publish_complaint_resolved(
                complaint_id=complaint_id,
                staff_id=data["staff_id"],
                staff_name=data["staff_name"]
            )

            return jsonify({
                "success": True,
                "message": "Event penyelesaian pengaduan berhasil dikirim ke RabbitMQ",
                "event": event_data
            }), 202

        else:
            return jsonify({
                "success": False,
                "message": "Status hanya dapat diubah menjadi diproses atau selesai"
            }), 400

    except Exception as error:
        return jsonify({
            "success": False,
            "message": str(error)
        }), 502