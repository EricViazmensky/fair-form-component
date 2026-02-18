import { defineStore } from "pinia";
import { computed, ref, type ComputedRef, type Ref } from "vue";
import type { ISurvey } from "../interfaces/survey.interface";
import type {
  IQuestion,
  IQuestionCategory,
} from "../interfaces/questions.interface";

export const useSurveyStore = defineStore("survey", () => {
  const surveys: Ref<Map<string, ISurvey[]>> = ref(new Map());
  const surveyQuestionCategories: Ref<IQuestionCategory[]> = ref([]);
  const sectionQuestions: Ref<Map<string, IQuestion[]>> = ref(new Map());

  async function getSurveyCategories() {
    const response = await fetch("/QuestionCategories.json");
    const categories: Promise<{ categories: IQuestionCategory[] }> =
      await response.json();
    surveyQuestionCategories.value = (await categories).categories.sort(
      (a, b) => a.order - b.order,
    );
  }

  async function fetchSurveySectionQuestions(catID: string) {
    if (!sectionQuestions.value.has(catID)) {
      const response = await fetch(`${catID}.json`);
      const questions: Promise<{ questions: IQuestion[] }> =
        await response.json();
      setTimeout(
        async () =>
          sectionQuestions.value.set(catID, (await questions).questions),
        5000,
      );
    }
  }

  return {
    surveys,
    surveyQuestionCategories,
    getSurveyCategories,
    fetchSurveySectionQuestions,
    sectionQuestions,
  };
});
