<template>
  <dialog class="modal" :open="open">
    <div class="modal-box w-90">
      <p class="py-2 text-center">You are sure to delete the next {{ projectOrTask }}?</p>
      <h3 class="text-lg font-bold text-center">{{ name }}</h3>
      <div class="modal-action">
        <form class="w-full" method="dialog" @submit.prevent="acceptHandler">
          <div class="flex justify-center mt-5 gap-4 items-center">
            <button type="button" @click="closeModal" class="btn btn-secondary text-black">
              Close
            </button>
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
interface Props {
  open: boolean;
  id: string;
  name: string;
  projectOrTask: string;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  accept: [{ id: string }];
  close: [void];
}>();

const closeModal = () => {
  emit('close');
};

const acceptHandler = () => {
  emit('accept', { id: props.id });
  emit('close');
};
</script>
