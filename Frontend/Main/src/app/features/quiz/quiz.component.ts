import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { QuizQuestion, QuizTopic, quizTopics } from './quiz-data';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css']
})
export class QuizComponent {
  readonly topic: QuizTopic | undefined;
  readonly optionLetters = ['A', 'B', 'C', 'D'];
  questionIndex = 0;
  selectedOption: number | null = null;
  score = 0;
  isComplete = false;

  constructor(route: ActivatedRoute, private readonly router: Router) {
    const topicId = route.snapshot.paramMap.get('topicId');
    this.topic = quizTopics.find((topic) => topic.id === topicId);

    if (!this.topic) {
      this.router.navigateByUrl('/tests');
    }
  }

  get currentQuestion(): QuizQuestion | undefined {
    return this.topic?.questions[this.questionIndex];
  }

  get isLastQuestion(): boolean {
    return this.topic !== undefined && this.questionIndex === this.topic.questions.length - 1;
  }

  get progressPercent(): number {
    return this.topic ? ((this.questionIndex + 1) / this.topic.questions.length) * 100 : 0;
  }

  get scorePercent(): number {
    return this.topic ? Math.round((this.score / this.topic.questions.length) * 100) : 0;
  }

  get resultMessage(): string {
    if (this.scorePercent >= 80) {
      return 'Excellent work. You are building strong exam-ready knowledge.';
    }
    if (this.scorePercent >= 60) {
      return 'Good progress. Review the topic and try again to improve your score.';
    }
    return 'Keep practicing. A second attempt is a great way to strengthen the basics.';
  }

  selectOption(optionIndex: number): void {
    this.selectedOption = optionIndex;
  }

  submitAnswer(): void {
    const question = this.currentQuestion;
    if (!this.topic || !question || this.selectedOption === null || this.isComplete) {
      return;
    }

    if (this.selectedOption === question.answerIndex) {
      this.score += 1;
    }

    if (this.isLastQuestion) {
      this.isComplete = true;
      return;
    }

    this.questionIndex += 1;
    this.selectedOption = null;
  }

  resetQuiz(): void {
    this.questionIndex = 0;
    this.selectedOption = null;
    this.score = 0;
    this.isComplete = false;
  }

  leaveQuiz(): void {
    this.router.navigateByUrl('/tests');
  }
}
