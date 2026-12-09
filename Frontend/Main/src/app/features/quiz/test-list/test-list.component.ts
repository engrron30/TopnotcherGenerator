import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface PracticeTest {
  number: string;
  title: string;
  category: string;
  questionCount: number;
  duration: string;
}

@Component({
  selector: 'app-test-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './test-list.component.html',
  styleUrls: ['./test-list.component.css']
})
export class TestListComponent {
  readonly tests: PracticeTest[] = [
    {
      number: '01',
      title: 'Circuit Analysis Essentials',
      category: 'Mathematics and General Engineering',
      questionCount: 20,
      duration: '30 min'
    },
    {
      number: '02',
      title: 'Electronic Devices and Circuits',
      category: 'Electronics Engineering',
      questionCount: 25,
      duration: '35 min'
    },
    {
      number: '03',
      title: 'Digital Systems and Logic Circuits',
      category: 'Electronics Engineering',
      questionCount: 20,
      duration: '30 min'
    },
    {
      number: '04',
      title: 'Communication Systems Fundamentals',
      category: 'Electronics Engineering',
      questionCount: 20,
      duration: '30 min'
    },
    {
      number: '05',
      title: 'Electrical Engineering Principles',
      category: 'Electrical Engineering',
      questionCount: 25,
      duration: '35 min'
    }
  ];
}
