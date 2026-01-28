import { Routes } from '@angular/router';
import { Signup } from './pages/signup/signup';
import { Chat } from './pages/chat/chat';
import { AgentChoice } from './pages/agent-choice/agent-choice';
import { Profile } from './pages/profile/profile';
import { NotFound } from './pages/not-found/not-found';
import { LayoutComponent } from './components/layout/layout';

export const routes: Routes = [
  { path: '', redirectTo: '/agent-choice', pathMatch: 'full' },
  { path: 'signup', component: Signup },
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'agent-choice', component: AgentChoice },
      { path: 'chat/:agentId', component: Chat },
      { path: 'profile', component: Profile },
    ],
  },
  { path: '**', component: NotFound },
];
