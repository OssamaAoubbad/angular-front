import { Injectable, signal } from '@angular/core';
import { Message } from '../models/message.model';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private messagesSignal = signal<Message[]>([]);
  messages = this.messagesSignal.asReadonly();

  private conversationHistory = new Map<string, Message[]>();

  constructor() {}

  loadConversation(agentId: string): void {
    const history = this.conversationHistory.get(agentId) || [];
    this.messagesSignal.set(history);
  }

  addMessage(sender: 'user' | 'ai', content: string): void {
    const newMessage: Message = {
      sender,
      content,
      timestamp: new Date(),
    };
    this.messagesSignal.update(msgs => [...msgs, newMessage]);
  }

  saveConversation(agentId: string): void {
    this.conversationHistory.set(agentId, this.messagesSignal());
  }

  clearMessages(): void {
    this.messagesSignal.set([]);
  }

  // Simulated AI response (in production, this would call a backend API)
  async getAIResponse(message: string, agentId: string): Promise<string> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const responses: Record<string, string[]> = {
      education: [
        'Excellente question sur vos études! Voici comment vous pourriez aborder cela...',
        'Voici une stratégie d\'apprentissage efficace pour ce sujet...',
        'Je comprends, c\'est important dans votre parcours académique. Voici mon conseil...',
        'Pour progresser dans votre apprentissage, je vous suggère...',
        'C\'est un concept clé! Laissez-moi vous expliquer cette approche pédagogique...',
      ],
      orientation: [
        'C\'est une excellente question sur votre orientation! Voici ce que je recommande...',
        'Pour choisir le bon parcours, considérez ces facteurs importants...',
        'Voici les débouchés professionnels pour cette filière...',
        'En termes d\'orientation académique, je vous suggère de...',
        'C\'est une décision importante! Voici les différentes options disponibles...',
      ],
      'insertion-pro': [
        'Excellente préparation pour votre carrière! Voici comment améliorer votre CV...',
        'Pour réussir en entretien d\'embauche, je vous recommande...',
        'Voici comment rédiger une lettre de motivation convaincante...',
        'Pour trouver un stage, vous pourriez essayer cette approche...',
        'Excellente initiative! Voici comment préparer votre entrée sur le marché du travail...',
      ],
    };

    const agentResponses = responses[agentId] || responses['education'];
    return agentResponses[Math.floor(Math.random() * agentResponses.length)];
  }
}
