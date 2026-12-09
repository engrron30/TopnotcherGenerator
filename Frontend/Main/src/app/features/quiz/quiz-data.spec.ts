import { quizTopics } from './quiz-data';

describe('quizTopics', () => {
  it('provides ten four-option questions per topic with the requested difficulty mix', () => {
    quizTopics.forEach((topic) => {
      expect(topic.questions.length).toBe(10);

      const difficultyCounts = topic.questions.reduce(
        (counts, question) => {
          counts[question.difficulty] += 1;
          return counts;
        },
        { Easy: 0, Medium: 0, Hard: 0 }
      );

      expect(difficultyCounts).toEqual({ Easy: 3, Medium: 4, Hard: 3 });
      topic.questions.forEach((question) => {
        expect(question.options.length).toBe(4);
        expect(question.answerIndex).toBeGreaterThanOrEqual(0);
        expect(question.answerIndex).toBeLessThan(question.options.length);
      });
    });
  });
});
