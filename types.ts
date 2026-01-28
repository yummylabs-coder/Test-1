
export enum Priority {
  P1 = 'P1',
  P2 = 'P2',
  P3 = 'P3'
}

export enum TaskStatus {
  PENDING = 'PENDING',
  ACTIONED = 'ACTIONED',
  RESOLVED = 'RESOLVED'
}

export enum AppView {
  INBOX = 'INBOX',
  RESOLUTION = 'RESOLUTION',
  TIMELINE = 'TIMELINE'
}

export interface ActionItem {
  id: string;
  priority: Priority;
  title: string;
  subtitle: string;
  receivedAt: string;
  status: TaskStatus;
  description: string;
  client: string;
}

export interface HistoryEvent {
  time: string;
  label: string;
  description: string;
  icon?: string;
}
