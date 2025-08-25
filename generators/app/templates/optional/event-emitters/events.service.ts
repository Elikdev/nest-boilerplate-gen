import { Injectable } from '@nestjs/common';
import { OnEvent, EventEmitter2 } from '@nestjs/event-emitter';
import { EVENTS } from './events';

@Injectable()
export class EventsService {
  constructor(private eventEmitter: EventEmitter2) {}

  // Event listeners
  @OnEvent(EVENTS.USER_CREATED)
  handleUserCreated(payload: any) {
    console.log('User created event received:', payload);
    // Add your user created logic here
    // e.g., send welcome email, log audit trail, etc.
  }

  @OnEvent(EVENTS.USER_UPDATED)
  handleUserUpdated(payload: any) {
    console.log('User updated event received:', payload);
    // Add your user updated logic here
  }

  @OnEvent(EVENTS.EMAIL_SEND)
  handleEmailSend(payload: any) {
    console.log('Email send event received:', payload);
    // Add your email sending logic here
  }

  @OnEvent(EVENTS.GENERATE_REPORT)
  handleGenerateReport(payload: any) {
    console.log('Generate report event received:', payload);
    // Add your report generation logic here
  }

  // Event emitters
  emitUserCreated(user: any) {
    this.eventEmitter.emit(EVENTS.USER_CREATED, user);
  }

  emitUserUpdated(user: any) {
    this.eventEmitter.emit(EVENTS.USER_UPDATED, user);
  }

  emitEmailSend(emailData: any) {
    this.eventEmitter.emit(EVENTS.EMAIL_SEND, emailData);
  }

  emitGenerateReport(reportData: any) {
    this.eventEmitter.emit(EVENTS.GENERATE_REPORT, reportData);
  }
}
