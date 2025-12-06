import { ref } from 'vue';
import { useProjectsStore } from '../stores/projects.store';

export const useProjectModal = () => {
  const projectsStore = useProjectsStore();
  const modalOpen = ref(false);
  const projectToEdit = ref<{ id: string; name: string } | null>(null);

  const editProject = (id: string, name: string) => {
    projectToEdit.value = { id, name };
    modalOpen.value = true;
  };

  const closeModal = () => {
    modalOpen.value = false;

    setTimeout(() => {
      projectToEdit.value = null;
    }, 350);
  };

  const saveProject = (newName: string) => {
    if (projectToEdit.value) {
      projectsStore.editProject(projectToEdit.value.id, newName);
    } else {
      projectsStore.addProject(newName);
    }

    closeModal();
  };

  return {
    modalOpen,
    projectToEdit,

    editProject,
    closeModal,
    saveProject,
  };
};
