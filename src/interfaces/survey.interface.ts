import type { IQuestion, IQuestionCategory } from './questions.interface';

interface IBaseSurvey {
  workflow: string;
  submittedBy: string;
  submittedAt: string;
}

export interface ISurvey extends IBaseSurvey {
  surveySections: ISurveySection[];
}

export interface ISurveySection {
  questionCategory: IQuestionCategory;
  questions: IQuestion[];
}

export interface ISurveyQuestionResponse {
  questionId: string;
  response: string;
  comment: string;
}

export interface ISurveyResponse extends IBaseSurvey {
  responses: ISurveyQuestionResponse[];
}
