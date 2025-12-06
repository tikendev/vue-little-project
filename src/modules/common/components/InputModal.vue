<template>
  <dialog class="modal" :open="open">
    <div class="modal-box">
      <h3 class="text-lg font-bold">{{ title }}</h3>
      <p v-if="subTitle" class="py-4 text-gray-400">
        {{ subTitle }}
      </p>

      <div class="modal-action flex flex-col">
        <form method="dialog" @submit.prevent="submitValue">
          <input
            ref="inputRef"
            type="text"
            :placeholder="placeholder ?? 'Ingrese un valor'"
            class="input input-accent w-full flex-1"
            v-model="inputValue"
            @keydown.enter.prevent="submitValue"
          />
          <div class="flex justify-end mt-5 gap-4 items-center">
            <button @click="closeModal" class="btn btn-secondary text-black">Close</button>
            <button type="submit" class="btn btn-accent font-bold">Accept</button>
          </div>
        </form>
      </div>
    </div>
  </dialog>

  <div
    v-if="open"
    class="modal-backdrop fixed top-0 left-0 z-10 bg-black opacity-40 w-screen h-screen"
  ></div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

interface Props {
  open: boolean;
  placeholder?: string;
  title: string;
  subTitle?: string;
  initialValue?: string;
}

const props = defineProps<Props>();

const emits = defineEmits<{
  close: [void];
  value: [text: string];
}>();

const inputValue = ref('');
const inputRef = ref<HTMLInputElement | null>(null);

watch(props, ({ open }) => {
  if (open) {
    setTimeout(() => {
      inputValue.value = props.initialValue ?? '';
      inputRef.value?.focus();
    }, 50);
  }
});

const submitValue = () => {
  if (!inputValue.value) {
    inputRef.value?.focus();
    return;
  }

  emits('value', inputValue.value.trim());
  emits('close');

  inputValue.value = '';
};

const closeModal = () => {
  inputValue.value = '';
  emits('close');
};
</script>

<style scoped></style>
