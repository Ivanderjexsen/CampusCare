from flask import Flask, jsonify
from app.database import check_database_connection
from app.resolution_routes import resolution_bp


def create_app():
    app = Flask(__name__)

    app.register_blueprint(resolution_bp)

    @app.route("/health", methods=["GET"])
    def health():
        database_status = check_database_connection()

        if database_status:
            return jsonify({
                "success": True,
                "service": "resolution-service",
                "status": "healthy",
                "database": "connected"
            }), 200

        return jsonify({
            "success": False,
            "service": "resolution-service",
            "status": "unhealthy",
            "database": "disconnected"
        }), 503

    return app  