import amqplib from 'amqplib';

let channel: amqplib.Channel;

export const connectRabbitMQ = async () => {
    try {
      const connection = await amqplib.connect({
        protocol: 'amqp',
        hostname: process.env.RABBITMQ_HOST || 'localhost',
        port: 5672,
        username: process.env.RABBITMQ_USER || 'guest',
        password: process.env.RABBITMQ_PASSWORD || 'guest',
      })
      
      channel = await connection.createChannel();
      console.log('Connected to RabbitMQ✅');
      return channel;

    } catch (error) {
        console.error('RabbitMQ connection error:', error);
        process.exit(1);
    }
}


export const publishToQueue = async (queueName: string, message: any) => {
   if (!channel) {
     throw new Error('RabbitMQ channel is not established');
     return
  }
  
  await channel.assertQueue(queueName, { durable: true });
  channel.sendToQueue(queueName, Buffer.from(JSON.stringify(message)), {
    persistent: true,
  });
}