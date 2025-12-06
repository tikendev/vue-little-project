<template>
  <div class="w-full">
    <section class="mt-4 ml-8">
      <bread-crumbs :name="project?.name ?? 'No name'" />
    </section>
    <section class="mt-4 ml-8 w-80">
      <input
        ref="inputRef"
        class="input input-accent w-full opacity-60 transition-all hover:opacity-100 focus:opacity-100"
        placeholder="New task"
        type="text"
        v-model="newTask"
        @keyup.enter="addTask"
      />
    </section>
    <section class="m-4">
      <div class="overflow-x-auto">
        <table class="table">
          <!-- head -->
          <thead>
            <tr>
              <th class="w-1/4">Completed</th>
              <th class="w-1/4">Task</th>
              <th class="w-1/4">Completed on</th>
              <th class="w-1/4"></th>
            </tr>
          </thead>
          <tbody>
            <tr
              class="hover:bg-base-300 group h-16 w-full transition-all"
              v-for="task in project?.tasks"
              :key="task.id"
            >
              <th>
                <input
                  type="checkbox"
                  class="checkbox checkbox-accent"
                  :checked="!!task.completedAt"
                  @change="projectStore.toggleTask(project?.id ?? '', task.id)"
                />
              </th>
              <td>{{ task.name }}</td>
              <td>{{ task.completedAt }}</td>
              <td>
                <div style="width: fit-content">
                  <button
                    @click="openAlertModal(project?.id ?? '', task.name, task.id)"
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
    </section>
    <alert-modal
      project-or-task="task"
      :name="taskToDelete?.taskName ?? ''"
      :id="taskToDelete?.projectId ?? ''"
      :open="confirmDeleteOpen"
      @close="confirmDeleteOpen = false"
      @accept="
        () => projectStore.removeTask(taskToDelete?.projectId ?? '', taskToDelete?.taskId ?? '')
      "
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';

import BreadCrumbs from '@common/components/BreadCrumbs.vue';
import { useProjectsStore } from '../stores/projects.store';
import type { Project } from '../interfaces/project.interface';
import AlertModal from '@common/components/AlertModal.vue';

interface Props {
  id: string;
}

const router = useRouter();
const props = defineProps<Props>();
const projectStore = useProjectsStore();
const project = ref<Project | null>();
const newTask = ref('');
const inputRef = ref<HTMLInputElement | null>(null);
const confirmDeleteOpen = ref(false);
const taskToDelete = ref<{ projectId: string; taskName: string; taskId: string } | null>(null);

const openAlertModal = (projectId: string, taskName: string, taskId: string) => {
  if (!projectId || !taskName) return;

  taskToDelete.value = { projectId, taskName, taskId };
  confirmDeleteOpen.value = true;
};

const addTask = () => {
  if (!project.value) return;
  projectStore.addTaskToProject(project.value.id, newTask.value);
  newTask.value = '';
};

watch(
  () => props.id,
  () => {
    setTimeout(() => {
      inputRef.value?.focus();
    }, 50);

    project.value = projectStore.projectList.find((project) => project.id === props.id);
    if (!project.value) {
      router.replace('/');
    }
  },
  {
    immediate: true,
  },
);
</script>
