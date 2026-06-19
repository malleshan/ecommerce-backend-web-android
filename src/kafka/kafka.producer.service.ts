import { Injectable, Logger } from '@nestjs/common';
import { KafkaTopic } from './kafka.topics';

@Injectable()
export class KafkaProducerService {
  private readonly logger = new Logger(KafkaProducerService.name);

  emit(topic: KafkaTopic | string, message: unknown): void {
    // TODO: wire kafkajs producer.send({ topic, messages: [...] }) here.
    this.logger.log(`[kafka] emit ${topic}: ${JSON.stringify(message)}`);
  }
}
