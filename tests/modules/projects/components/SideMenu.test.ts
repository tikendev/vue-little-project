import { mount } from '@vue/test-utils';
import SideMenu from '@projects/components/SideMenu.vue';
import { createTestingPinia } from '@pinia/testing';
import { useProjectsStore } from '@projects/stores/projects.store';
import { fakeProjects } from '@mocks/projects.fake';
import { nextTick } from 'vue';

describe('<SideMenu />', () => {
  const wrapper = mount(SideMenu, {
    global: {
      stubs: ['RouterLink'],
      plugins: [createTestingPinia()],
    },
  });

  const store = useProjectsStore();

  beforeEach(() => {
    store.$patch({
      projects: [],
    });
  });

  test('should render with no projects', () => {
    expect(wrapper.html()).toContain('No projects');
  });

  test('should render with projects', async () => {
    store.$patch({
      projects: fakeProjects,
    });

    await nextTick();

    expect(wrapper.html()).not.toContain('No projects');
    expect(wrapper.html()).toMatchSnapshot();
  });
});
