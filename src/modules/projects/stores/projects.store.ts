import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type { Project } from '../interfaces/project.interface';
import { v4 as uuidv4 } from 'uuid';
import { useLocalStorage } from '@vueuse/core';

export const useProjectsStore = defineStore('projects', () => {
  const projects = ref(useLocalStorage<Project[]>('projects', []));

  const addProject = (name: string) => {
    if (name.length === 0) return;

    projects.value.push({
      id: uuidv4(),
      name: name,
      tasks: [],
    });
  };

  const editProject = (projectId: string, name: string) => {
    const project = projects.value.find((project) => project.id === projectId);

    if (!project) return;
    if (project.name === name) return;
    project.name = name;

    return project;
  };

  const removeProject = (id: string) => {
    const index = projects.value.findIndex((project) => project.id === id);

    if (index === -1) return false;
    projects.value.splice(index, 1);

    return true;
  };

  const addTaskToProject = (projectId: string, taskName: string) => {
    if (taskName.trim().length === 0) return;

    const project = projects.value.find((project) => project.id === projectId);
    if (!project) return;

    project?.tasks.push({
      id: uuidv4(),
      name: taskName,
    });
  };

  const toggleTask = (projectId: string, taskId: string) => {
    const project = projects.value.find((project) => project.id === projectId);
    if (!project) return;

    const task = project.tasks.find((task) => task.id === taskId);
    if (!task) return;

    const date = new Date();
    task.completedAt = task.completedAt
      ? undefined
      : date.toLocaleString('es-ES', {
          timeZone: 'Europe/Madrid',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });
  };

  const removeTask = (projectId: string, taskId: string) => {
    const project = projects.value.find((project) => project.id === projectId);
    if (!project) return;

    const index = project.tasks.findIndex((task) => task.id === taskId);
    if (index === -1) return false;

    project.tasks.splice(index, 1);
    return true;
  };

  return {
    // Properties
    projects,

    // Getter
    projectList: computed(() => [...projects.value]),
    noProjects: computed(() => projects.value.length === 0),
    projectsWithCompletion: computed(() => {
      return projects.value.map((project) => {
        const total = project.tasks.length;
        const completed = project.tasks.filter((task) => task.completedAt).length;
        const completion = total === 0 ? 0 : (completed / total) * 100;

        return {
          id: project.id,
          name: project.name,
          taskCount: total,
          completion: Math.round(completion),
        };
      });
    }),

    // Actions
    addProject,
    editProject,
    removeProject,
    addTaskToProject,
    toggleTask,
    removeTask,
  };
});
