import { mount } from '@vue/test-utils';
import ProjectsView from '@projects/views/ProjectsView.vue';
import { createTestingPinia } from '@pinia/testing';
import { useProjectsStore } from '@projects/stores/projects.store';
import { fakeProjects } from '@mocks/projects.fake';
import { nextTick } from 'vue';

describe('<ProjectsView />', () => {
  const wrapper = mount(ProjectsView, {
    global: {
      plugins: [createTestingPinia()],
    },
  });

  const store = useProjectsStore();

  beforeEach(() => {
    store.$patch({
      projects: fakeProjects,
    });
  });

  test('should be render with projects', async () => {
    await nextTick();

    const tableRows = wrapper.findAll('tbody tr');
    expect(tableRows.length).toBe(5);

    tableRows.forEach((row, index) => {
      const project = fakeProjects[index];
      const cell = row.findAll('td');
      expect(cell.at(0)!.text()).toBe(project.name);
      expect(cell.at(1)!.text()).toBe(project.tasks.length.toString());
    });
  });

  test('should call addProject method on modal', () => {
    const inputModal = wrapper.findComponent({ name: 'InputModal' });
    const newProjectName = 'New Project with Pinia';

    inputModal.vm.$emit('value', newProjectName);

    expect(store.addProject).toHaveBeenCalled();
    expect(store.addProject).toHaveBeenCalledWith(newProjectName);
  });
});
