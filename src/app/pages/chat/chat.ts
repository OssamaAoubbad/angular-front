import { Component, OnInit, signal, computed, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ChatService } from '../../services/chat';
import { StudentProfileService } from '../../services/student-profile';

@Component({
  selector: 'app-chat',
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css',
})
export class Chat implements OnInit {
  @ViewChild('messagesContainer') messagesContainer?: ElementRef;

  agentId = signal<string>('');
  agentName = signal<string>('Assistant');
  newMessage = signal<string>('');
  isLoading = signal<boolean>(false);
  messages = computed(() => this.chatService.messages());

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private chatService: ChatService,
    private profileService: StudentProfileService,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['agentId'];
      this.agentId.set(id);
      this.chatService.loadConversation(id);
      this.setAgentName(id);

      // Add welcome message if no messages
      if (this.messages().length === 0) {
        this.chatService.addMessage(
          'ai',
          `Bonjour! Je suis votre assistant ${this.agentName()}. Comment puis-je vous aider aujourd'hui?`
        );
      }
    });
  }

  private setAgentName(agentId: string): void {
    const names: Record<string, string> = {
      education: 'Éducation',
      orientation: 'Orientation',
      'insertion-pro': 'Insertion Professionnelle',
    };
    this.agentName.set(names[agentId] || 'Assistant');
  }

  async sendMessage(): Promise<void> {
    const message = this.newMessage().trim();
    if (!message) return;

    this.newMessage.set('');
    this.chatService.addMessage('user', message);
    this.scrollToBottom();

    this.isLoading.set(true);
    try {
      const aiResponse = await this.chatService.getAIResponse(message, this.agentId());
      this.chatService.addMessage('ai', aiResponse);
    } finally {
      this.isLoading.set(false);
    }

    this.scrollToBottom();
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      if (this.messagesContainer) {
        this.messagesContainer.nativeElement.scrollTop =
          this.messagesContainer.nativeElement.scrollHeight;
      }
    }, 0);
  }

  goBack(): void {
    this.chatService.saveConversation(this.agentId());
    this.router.navigate(['/agent-choice']);
  }

  goToProfile(): void {
    this.chatService.saveConversation(this.agentId());
    this.router.navigate(['/profile']);
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }
}
