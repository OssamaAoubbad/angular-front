import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { StudentProfileService } from '../../services/student-profile';

interface Agent {
  id: string;
  name: string;
  description: string;
  icon: string;
  specialties: string[];
}

@Component({
  selector: 'app-agent-choice',
  imports: [CommonModule],
  templateUrl: './agent-choice.html',
  styleUrl: './agent-choice.css',
})
export class AgentChoice {
  agents: Agent[] = [
    {
      id: 'education',
      name: '🎓 Agent Éducation',
      description: 'Aide avec vos études et méthodes d\'apprentissage. Posez des questions sur vos cours, les devoirs et les concepts difficiles.',
      icon: '📚',
      specialties: ['Mathématiques', 'Sciences', 'Langues', 'Littérature'],
    },
    {
      id: 'orientation',
      name: '🧭 Agent Orientation',
      description: 'Accompagnement pour le choix de parcours académique et professionnel. Explorez les carrières et les formations.',
      icon: '🎯',
      specialties: ['Parcours académiques', 'Choix de filière', 'Débouchés professionnels', 'Formations'],
    },
    {
      id: 'insertion-pro',
      name: '💼 Agent Insertion Pro',
      description: 'Conseils pratiques pour votre CV, vos candidatures et votre entrée sur le marché du travail.',
      icon: '✨',
      specialties: ['Rédaction de CV', 'Préparation entretiens', 'Lettres de motivation', 'Stages'],
    }
  ];

  selectedAgent = signal<Agent | null>(null);

  constructor(
    private router: Router,
    private profileService: StudentProfileService,
  ) {}

  selectAgent(agent: Agent): void {
    this.selectedAgent.set(agent);
    setTimeout(() => {
      this.router.navigate(['/chat', agent.id]);
    }, 300);
  }
}
