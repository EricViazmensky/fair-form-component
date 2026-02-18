<script lang="ts" setup>
import AutoComplete, {
  type AutoCompleteCompleteEvent,
  type AutoCompleteOptionSelectEvent,
} from "primevue/autocomplete";
import { ref, type Ref } from "vue";
const emits = defineEmits(["change", "invalid"]);

const options: Ref<string[]> = ref([]);
const invalid: Ref<boolean> = ref(false);

function emitSelectedResponse(event: AutoCompleteOptionSelectEvent) {
  emits("invalid", false);
  emits("change", event.value);
  invalid.value = false;
}

function setInvalid() {
  emits("invalid", true);
  emits("change", "");
  invalid.value = true;
}

function complete(event: AutoCompleteCompleteEvent) {
  const defaultOptions = ["First", "Second", "Third", "Fourth"];
  options.value = defaultOptions.filter((option: string) => {
    return option.toLocaleLowerCase().includes(event.query.toLocaleLowerCase());
  });
}
</script>
<template>
  <AutoComplete
    :suggestions="options"
    dropdown
    show-clear
    :invalid
    placeholder="Select a response"
    @option-select="emitSelectedResponse"
    @option-unselect="setInvalid"
    @complete="complete"
  ></AutoComplete>
</template>
