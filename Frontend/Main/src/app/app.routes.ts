import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { QuizComponent } from './features/quiz/quiz.component';
import { TestListComponent } from './features/quiz/test-list/test-list.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'tests/:topicId/quiz', component: QuizComponent },
  { path: 'tests', component: TestListComponent }
];
