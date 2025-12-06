import { useProjectsStore } from '@projects/stores/projects.store';
import { createPinia, setActivePinia } from 'pinia';
import { fakeProjects } from '@mocks/projects.fake';

describe('projects.store.ts', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    localStorage.clear();
  });

  test('should return default values', () => {
    const {
      noProjects,
      addProject,
      addTaskToProject,
      editProject,
      projectList,
      projects,
      projectsWithCompletion,
      removeProject,
      removeTask,
      toggleTask,
    } = useProjectsStore();

    expect(noProjects).toBe(true);
    expect(projectList).toEqual([]);
    expect(projects).toEqual([]);
    expect(projectsWithCompletion).toEqual([]);

    expect(addProject).toBeInstanceOf(Function);
    expect(addTaskToProject).toBeInstanceOf(Function);
    expect(removeProject).toBeInstanceOf(Function);
    expect(removeTask).toBeInstanceOf(Function);
    expect(toggleTask).toBeInstanceOf(Function);
    expect(editProject).toBeInstanceOf(Function);
  });

  test('add a project - action', () => {
    const store = useProjectsStore();
    const newProjectName = 'Learning Vue';

    const { addProject, projects } = store;

    addProject('');
    expect(projects).toHaveLength(0);
    expect(projects.length).toBe(0);
    expect(projects[0]).toEqual(undefined);
    expect(projects.at(0)).toBe(undefined);

    addProject(newProjectName);
    expect(projects).toHaveLength(1);
    expect(projects.length).toBe(1);
    expect(projects.at(0)).toEqual({
      id: expect.any(String),
      name: newProjectName,
      tasks: [],
    });
  });

  test('should load from localStorage', () => {
    localStorage.setItem('projects', JSON.stringify(fakeProjects));
    const store = useProjectsStore();
    const [project1, project2, project3, project4] = store.projects;

    expect(project1).toEqual({
      id: '1',
      name: 'Project 1',
      tasks: expect.any(Array),
    });
    expect(project4).toEqual({
      id: '4',
      name: 'Project 4',
      tasks: expect.any(Array),
    });
    expect(project2).toEqual(fakeProjects.at(1));
    expect(project3).toEqual(fakeProjects.at(2));

    store.projects.forEach((project) => {
      expect(project).toEqual({
        id: project.id,
        name: project.name,
        tasks: expect.any(Array),
      });
    });

    expect(store.projects.length).toBe(5);
  });

  test('add task to a project', () => {
    const store = useProjectsStore();
    const taskName = 'New Task';
    store.addProject('New Project');

    const project = store.projects.at(0)!;
    store.addTaskToProject(project.id, taskName);

    expect(project.tasks.length).toBe(1);
    expect(project.tasks[0]).toEqual({
      id: expect.any(String),
      name: expect.any(String),
      completedAt: undefined,
    });
  });

  test('toggles a task ', () => {
    const store = useProjectsStore();
    store.addProject('New Project');
    const project = store.projects.at(0)!;
    const taskName = 'New Task';

    store.addTaskToProject(project.id, taskName);

    const task = project.tasks.at(0)!;
    store.toggleTask(project.id, task.id);

    expect(task).toEqual({
      id: expect.any(String),
      name: taskName,
      completedAt: expect.any(String),
    });
    // expect(task.completedAt).toBeInstanceOf(Date);
  });

  test('should return the projects with completion', () => {
    const store = useProjectsStore();
    store.$patch((state) => {
      state.projects = fakeProjects;
    });

    // console.log(store.projectsWithCompletion);

    expect(store.projectsWithCompletion).toEqual([
      { id: '1', name: 'Project 1', taskCount: 4, completion: 25 },
      { id: '2', name: 'Project 2', taskCount: 0, completion: 0 },
      { id: '3', name: 'Project 3', taskCount: 0, completion: 0 },
      { id: '4', name: 'Project 4', taskCount: 2, completion: 50 },
      { id: '5', name: 'Project 5', taskCount: 4, completion: 25 },
    ]);
  });

  test('edit a project - action', () => {
    const store = useProjectsStore();
    store.$patch((state) => {
      state.projects = fakeProjects;
    });

    const project = store.projects.at(0)!;
    const newProjectName = 'Learning Vue';

    expect(project.name).toBe('Project 1');
    store.editProject(project.id, 'Project 1');

    expect(project.name).toBe('Project 1');
    expect(store.editProject('10', 'No existe el proyecto')).toBe(undefined);

    store.editProject(project.id, newProjectName);
    expect(project.name).toBe(newProjectName);
  });

  test('remove a project - action', () => {
    const store = useProjectsStore();
    store.$patch((state) => {
      state.projects = fakeProjects;
    });

    const project = store.projects.at(3)!;

    expect(store.projects.length).toBe(5);
    expect(store.removeProject('10')).toBe(false);

    store.removeProject(project.id);
    expect(store.projects.length).toBe(4);
    expect(store.removeProject('1')).toBe(true);
  });

  test('remove task from a project - action', () => {
    const store = useProjectsStore();
    store.$patch((state) => {
      state.projects = fakeProjects;
    });

    const projectId = store.projects.at(2)?.id;
    expect(store.removeTask('10', '1')).toBe(undefined);
    expect(store.removeTask(projectId!, '22')).toBe(false);
    expect(store.removeTask(projectId!, '1')).toBe(true);
  });
});
