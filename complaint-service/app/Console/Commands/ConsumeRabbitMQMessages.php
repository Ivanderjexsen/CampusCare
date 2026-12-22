<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Services\RabbitMQService;
use PhpAmqpLib\Connection\AMQPStreamConnection;
use PhpAmqpLib\Message\AMQPMessage;
use App\Models\Complaint;
use Illuminate\Support\Facades\DB;

class ConsumeRabbitMQMessages extends Command
{
    protected $signature = 'rabbitmq:consume';

    protected $description = 'Consume CampusCare RabbitMQ events';

    public function handle()
    {
        $connection = new AMQPStreamConnection(
            env('RABBITMQ_HOST', 'localhost'),
            (int) env('RABBITMQ_PORT', 5672),
            env('RABBITMQ_USER', 'guest'),
            env('RABBITMQ_PASSWORD', 'guest')
        );

        $channel = $connection->channel();

        $channel->exchange_declare(
            'campuscare_events',
            'topic',
            false,
            true,
            false
        );

        $channel->queue_declare(
            'complaint_service_queue',
            false,
            true,
            false,
            false
        );

        $channel->queue_bind(
            'complaint_service_queue',
            'campuscare_events',
            'complaint.resolved'
        );

        $callback = function (AMQPMessage $message) {
            $data = json_decode($message->getBody(), true);

            if (
                !is_array($data) ||
                empty($data['complaint_id']) ||
                empty($data['staff_id']) ||
                empty($data['staff_name'])
            ) {
                $this->error('Event tidak valid.');
                $message->ack();
                return;
            }

            DB::transaction(function () use ($data) {
                $complaint = Complaint::where(
                    'id',
                    $data['complaint_id']
                )->lockForUpdate()->first();

                if (!$complaint) {
                    throw new \RuntimeException(
                        'Pengaduan tidak ditemukan.'
                    );
                }

                if ($complaint->status === 'selesai') {
                    return;
                }

                if ($complaint->status !== 'diproses') {
                    throw new \RuntimeException(
                        'Pengaduan harus berstatus diproses sebelum selesai.'
                    );
                }

                $complaint->update([
                    'status' => 'selesai'
                ]);

                $complaint->statusHistories()->create([
                    'old_status' => 'diproses',
                    'new_status' => 'selesai',
                    'staff_id' => $data['staff_id'],
                    'staff_name' => $data['staff_name']
                ]);
            });

            $message->ack();

            $this->info(
                'Pengaduan #' . $data['complaint_id'] .
                ' berhasil diselesaikan melalui event RabbitMQ.'
            );
        };

        $channel->basic_qos(null, 1, null);

        $channel->basic_consume(
            'complaint_service_queue',
            '',
            false,
            false,
            false,
            false,
            $callback
        );

        $this->info('Menunggu event RabbitMQ...');

        while ($channel->is_consuming()) {
            $channel->wait();
        }

        $channel->close();
        $connection->close();

        return Command::SUCCESS;
    }
}