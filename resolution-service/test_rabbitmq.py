from app.rabbitmq import get_rabbitmq_connection

try:
    connection = get_rabbitmq_connection()

    print("Berhasil terhubung ke RabbitMQ!")

    connection.close()

except Exception as error:
    print(f"Gagal terhubung ke RabbitMQ: {error}")