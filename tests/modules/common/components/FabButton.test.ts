import { shallowMount } from '@vue/test-utils';
import FabButton from '@common/components/FabButton.vue';

describe('<FabButton />', () => {
  test('should render with default position', () => {
    const wrapper = shallowMount(FabButton);

    expect(wrapper.props()).toEqual({ position: 'bottom-right' });
    expect(wrapper.props().position).toBe('bottom-right');
  });

  test('should render with main classes', () => {
    const wrapper = shallowMount(FabButton);
    const buttonClasses = wrapper.find('button').classes();
    const mainClassButton = [
      'btn',
      'btn-circle',
      'btn-accent',
      'bg-cyan-400',
      'fixed',
      'bottom-right',
    ];

    expect(wrapper.find('button').classes()).toEqual(mainClassButton);
    expect(buttonClasses).toEqual(mainClassButton);
  });

  test('renders with top-left position', () => {
    const wrapper = shallowMount(FabButton, {
      props: {
        position: 'top-left',
      },
    });

    const button = wrapper.find('button');

    expect(wrapper.props().position).toBe('top-left');
    expect(button.classes()).toContain('top-left');
  });

  test('renders with top-right position', () => {
    const wrapper = shallowMount(FabButton, {
      props: {
        position: 'top-right',
      },
    });

    const button = wrapper.find('button');

    expect(wrapper.props().position).toBe('top-right');
    expect(button.classes()).toContain('top-right');
  });

  test('renders slot content inside button', () => {
    const wrapper = shallowMount(FabButton, {
      slots: {
        default: '<span>Hello World!</span>',
      },
    });

    const slotContent = wrapper.find('button span');

    expect(slotContent.exists()).toBe(true);
    expect(slotContent.text()).toBe('Hello World!');
  });
});
