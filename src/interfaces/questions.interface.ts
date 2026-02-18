export interface IQuestion {
  id: string,
  description: string,
  order: number
}

export interface IQuestionCategory {
  id: string,
  name: string,
  description: string,
  order: number
}

export interface IQuestionResponse {
  id: string,
  response: string,
  comment: string
}

