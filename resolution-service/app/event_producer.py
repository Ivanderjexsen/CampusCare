import json
import pika
from datetime import datetime, timezone
from app.rabbitmq import get_rabbitmq_connection


def publish_complaint_resolved(complaint_id, staff_id, staff_name):
    connection = get_rabbitmq_connection()
    channel = connection.channel()

    channel.exchange_declare(
        exchange="campuscare_events",
        exchange_type="topic",
        durable=True
    )

    event_data = {
        "event": "complaint.resolved",
        "complaint_id": complaint_id,
        "staff_id": staff_id,
        "staff_name": staff_name,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }

    channel.basic_publish(
        exchange="campuscare_events",
        routing_key="complaint.resolved",
        body=json.dumps(event_data),
        properties=pika.BasicProperties(
            delivery_mode=2,
            content_type="application/json"
        )
    )

    connection.close()

    return event_data