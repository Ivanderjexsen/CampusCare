
from flask import Blueprint
from app.resolution_controller import (
    create_resolution_controller,
    get_resolutions_controller,
    update_complaint_status_controller
)

resolution_bp = Blueprint("resolution", __name__)


@resolution_bp.route("/resolutions", methods=["POST"])
def create_resolution():
    return create_resolution_controller()


@resolution_bp.route(
    "/resolutions/complaint/<complaint_id>",
    methods=["GET"]
)
def get_resolutions(complaint_id):
    return get_resolutions_controller(complaint_id)


@resolution_bp.route(
    "/resolutions/complaint/<complaint_id>/status",
    methods=["PATCH"]
)
def update_complaint_status(complaint_id):
    return update_complaint_status_controller(complaint_id)
