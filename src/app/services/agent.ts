import { Injectable, signal } from '@angular/core';

export interface Agent {
  id: string;
  name: string;
  description: string;
  icon: string;
  specialties: string[];
}

@Injectable({
  providedIn: 'root',
})
export class AgentService {
  private agentsSignal = signal<Agent[]>([
   
  ]);

  agents = this.agentsSignal.asReadonly();

  constructor() {}

  getAgentById(id: string): Agent | undefined {
    return this.agents().find(agent => agent.id === id);
  }

  getAllAgents(): Agent[] {
    return this.agents();
  }
}
