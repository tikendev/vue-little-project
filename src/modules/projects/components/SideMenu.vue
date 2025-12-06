<template>
  <aside
    class="bg-base-200 w-70 box-border h-[75vh] max-h-[75vh] overflow-y-auto overflow-x-hidden"
  >
    <h2 class="text-lg font-bold mx-4">
      <RouterLink to="/">Projects</RouterLink>
    </h2>
    <p v-if="projectsStore.noProjects" class="text-sm text-gray-500 mx-4">No projects</p>
    <ul v-else class="menu rounded-box w-56">
      <li v-for="project in projectsStore.projectList" :key="project.id">
        <template v-if="project.tasks.length > 0">
          <details>
            <summary>
              <RouterLink :to="`/project/${project.id}`">
                {{ project.name }}
              </RouterLink>
            </summary>
            <ul>
              <li v-for="task in project.tasks" :key="task.id">
                <RouterLink :to="`/project/${project.id}`">{{ task.name }}</RouterLink>
              </li>
            </ul>
          </details>
        </template>

        <template v-else>
          <RouterLink :to="`/project/${project.id}`">
            {{ project.name }}
          </RouterLink>
        </template>
      </li>
    </ul>
  </aside>
</template>

<script setup lang="ts">
import { useProjectsStore } from '../stores/projects.store';

const projectsStore = useProjectsStore();
</script>

<style scoped></style>
