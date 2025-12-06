<template>
  <div class="overflow-x-auto w-full rounded-md border-2 border-cyan-300 bg-base-100 max-h-[75vh]">
    <table class="table table-fixed w-ful">
      <!-- head -->
      <thead>
        <tr>
          <th class="w-[4%]"></th>
          <!-- index -->
          <th class="w-20">Project</th>
          <!-- name -->
          <th class="w-[10%] text-center">Tasks</th>
          <!-- Tasks -->
          <th class="w-20">Progress</th>
          <!-- progress -->
          <th class="w-5"></th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(project, index) in projectsStore.projectsWithCompletion"
          :key="project.id"
          class="hover:bg-base-300 group h-16 w-full transition-all"
        >
          <th>{{ index + 1 }}</th>
          <td>
            <div class="tooltip tooltip-success" data-tip="Double click to edit">
              <span class="select-none" @dblclick="editProject(project.id, project.name)">
                {{ project.name }}
              </span>
            </div>
          </td>
          <td class="text-center">{{ project.taskCount }}</td>
          <td>
            <progress
              class="progress progress-success w-56"
              :value="project.completion"
              :max="100"
            ></progress>
            <span class="ml-5"> {{ project.completion }} %</span>
          </td>
          <td>
            <div style="width: fit-content">
              <button
                @click="openAlertModal(project.id, project.name)"
                class="btn btn-soft btn-accent hidden group-hover:block"
              >
                Delete
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <alert-modal
    project-or-task="project"
    :name="projectToDelete?.name ?? ''"
    :id="projectToDelete?.id ?? ''"
    :open="confirmDeleteOpen"
    @close="confirmDeleteOpen = false"
    @accept="() => projectsStore.removeProject(projectToDelete?.id ?? '')"
  />

  <custom-modal :open="customModalOpen">
    <template #header>
      <h1 class="text-3xl">Título del modal</h1>
    </template>

    <template #body>
      <p>Lasdasd lkasdl askdlaskd alsdk alsdk asldk aslkd aslkd</p>
    </template>

    <template #footer>
      <div class="flex justify-end mt-5 gap-2">
        <button @click="customModalOpen = false" class="btn">Close</button>
        <button class="btn btn-accent">Accept</button>
      </div>
    </template>
  </custom-modal>
  <fab-button @click="modalOpen = true" position="bottom-right">
    <add-circle />
  </fab-button>

  <fab-button class="hidden" @click="customModalOpen = true" position="bottom-left">
    <modal-icon />
  </fab-button>

  <input-modal
    :title="projectToEdit?.name ?? 'New project'"
    sub-title="Give a unique name to your project"
    :placeholder="projectToEdit ? 'Edit your project name' : 'Enter the name of the project'"
    :open="modalOpen"
    @close="closeModal"
    @value="saveProject"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import FabButton from '@common/components/FabButton.vue';
import AddCircle from '@common/icons/AddCircle.vue';
import InputModal from '@common/components/InputModal.vue';
import CustomModal from '@common/components/CustomModal.vue';
import ModalIcon from '@common/icons/ModalIcon.vue';
import { useProjectModal } from '../composables/useProjectModal';
import { useProjectsStore } from '../stores/projects.store';
import AlertModal from '@common/components/AlertModal.vue';

const customModalOpen = ref(false);
const projectsStore = useProjectsStore();
const confirmDeleteOpen = ref(false);
const projectToDelete = ref<{ id: string; name: string } | null>(null);
const { closeModal, editProject, modalOpen, projectToEdit, saveProject } = useProjectModal();

const openAlertModal = (id: string, name: string) => {
  if (!id || !name) return;

  projectToDelete.value = { id, name };
  confirmDeleteOpen.value = true;
};
</script>

<style scoped></style>
