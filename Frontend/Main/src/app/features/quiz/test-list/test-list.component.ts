import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { quizTopics } from '../quiz-data';

@Component({
  selector: 'app-test-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './test-list.component.html',
  styleUrls: ['./test-list.component.css']
})
export class TestListComponent {
  readonly tests = quizTopics;
}
