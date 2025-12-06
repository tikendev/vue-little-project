import { mount } from '@vue/test-utils';
import ProjectView from '@projects/views/ProjectView.vue';
import { useProjectsStore } from '@projects/stores/projects.store';
import { fakeProjects } from '@mocks/projects.fake';
import { useRouter } from 'vue-router';
import type { Mock } from 'vitest';

vi.mock('vue-router');
vi.mock('@projects/stores/projects.store');

describe('<ProjectView />', () => {
  test('should be render with a project', () => {
    (useProjectsStore as unknown as Mock).mockReturnValue({
      projectList: fakeProjects,
    });

    const wrapper = mount(ProjectView, {
      props: {
        id: '1',
      },
      global: {
        stubs: ['RouterLink'],
      },
    });

    const tableRows = wrapper.findAll('tbody tr');
    expect(tableRows.length).toBe(fakeProjects.at(0)?.tasks.length);
  });

  test('should redirect to projects if projectId not found', () => {
    (useProjectsStore as unknown as Mock).mockReturnValue({
      projectList: [],
    });

    const replaceSpy = vi.fn();
    (useRouter as Mock).mockReturnValue({
      replace: replaceSpy,
    });

    mount(ProjectView, {
      props: {
        id: '1',
      },
      global: {
        stubs: ['RouterLink'],
      },
    });

    expect(replaceSpy).toHaveBeenCalledWith('/');
  });
});
