import { mount } from '@vue/test-utils';
import CustomModal from '@common/components/CustomModal.vue';

describe('<CustomModal />', () => {
  test('renders dialog with default state', () => {
    const wrapper = mount(CustomModal);
    const modal = wrapper.find('.modal');

    console.log(modal.attributes('open'));

    expect(modal.attributes('open')).toBeUndefined();
  });

  test('renders dialog with header, body and footer slots', () => {
    const wrapper = mount(CustomModal, {
      slots: {
        header: '<span>Header content</span>',
        body: '<p>Body content</p>',
        footer: '<p>Footer content</p>',
      },
    });

    expect(wrapper.text()).toContain('Header content');
    expect(wrapper.text()).toContain('Body content');
    expect(wrapper.text()).toContain('Footer content');
    expect(wrapper.find('.my-5').text()).toContain('Body content');
  });

  test('opens and closes dialog when open prop changes', async () => {
    const wrapper = mount(CustomModal, {
      props: {
        open: true,
      },
    });

    const modal = wrapper.find('.modal');
    expect(modal.attributes('open')).toBeDefined();

    const modalBackground = wrapper.find('.modal-backdrop');
    expect(modalBackground.exists()).toBe(true);
    expect(modalBackground.classes()).toEqual([
      'modal-backdrop',
      'fixed',
      'top-0',
      'left-0',
      'z-10',
      'bg-black',
      'opacity-40',
      'w-screen',
      'h-screen',
    ]);

    await wrapper.setProps({ open: false });
    expect(modal.attributes('open')).toBeUndefined();
    expect(wrapper.find('.modal-backdrop').exists()).toBe(false);
  });
});
