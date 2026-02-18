<script lang="ts" setup>
import { useSurveyStore } from "../../stores/survey.store";
import { Panel, Textarea, type PanelToggleEvent } from "primevue";
import { onMounted } from "vue";
import SurveyResponseDropDown from "../../components/SurveyResponseDropDown.vue";

const surveyStore = useSurveyStore();

onMounted(async () => {
  await surveyStore.getSurveyCategories();
});

async function handleToggle(event: PanelToggleEvent, id: string) {
  if (!event.value) {
    await surveyStore.fetchSurveySectionQuestions(id);
  }
}
</script>
<template>
  <section>
    <Panel
      v-for="questionCategory of surveyStore.surveyQuestionCategories"
      class="survey-panel"
      toggleable
      :collapsed="true"
      :id="questionCategory.id"
      @toggle="handleToggle($event, questionCategory.id)"
    >
      <template #header>
        {{ questionCategory.name }} {{ questionCategory.description }}
      </template>
      <div
        class="response-row"
        v-for="question of surveyStore.$state.sectionQuestions
          .get(questionCategory.id)
          ?.sort((a, b) => a.order - b.order)"
      >
        <span :id="question.id + 'Label'">{{ question.description }}</span>
        <SurveyResponseDropDown
          :id="question.id + 'Response'"
        ></SurveyResponseDropDown>
        <Textarea
          placeholder="Add a comment"
          :id="question.id + 'Comment'"
          :name="question.id + 'Comment'"
        ></Textarea>
      </div>
    </Panel>
  </section>
</template>
<style>
.survey-panel {
  margin: 5px 0;
}

.response-row {
  display: flex;
  flex: 1;
  flex-direction: row;
  align-items: baseline;
  margin-bottom: 5px;
  span {
    display: flex;
    flex-basis: 20%;
  }
  div {
    display: flex;
    flex-basis: 30%;
    flex-direction: row;
    height: 100%;
  }
  textarea {
    margin-left: 5px;
    height: 50px;
    display: flex;
    flex-grow: 1;
  }
}
</style>
