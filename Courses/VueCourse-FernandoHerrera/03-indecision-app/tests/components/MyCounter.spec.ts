import { test, describe, expect } from 'vitest';
import MyCounter from '@/components/MyCounter.vue';
import { mount } from '@vue/test-utils';

describe('<MyCounter />', () => {
  const value = 5;
  const decrements = 2;
  const wrapper = mount(MyCounter, {
    props: {
      value: value,
    },
  });
  test('should match snapshot', () => {
    console.log(wrapper.html());
    expect(wrapper.html()).toMatchSnapshot();
  });

  test('renders the counter value correctly', () => {
    console.log(wrapper.html());
    expect(wrapper.find('h3').text()).toContain(`Counter: ${value}`);
    expect(wrapper.find('[data-testid="square-label"]').text()).toContain(
      `Square: ${value * value}`,
    );

    const [counterLabel, squareLabel] = wrapper.findAll('h3');

    expect(counterLabel.text()).toContain(`Counter: ${value}`);
    expect(squareLabel.text()).toContain(`Square: ${value * value}`);
  });

  test('increments the counter when +1 button is clicked', async () => {
    const value = 5;
    const wrapper = mount(MyCounter, {
      props: {
        value: value,
      },
    });

    const btnIncrement = wrapper.find('button');
    console.log(btnIncrement.html());
    await btnIncrement.trigger('click');

    const [counterLabel, squareLabel] = wrapper.findAll('h3');

    expect(counterLabel.text()).toContain(`Counter: ${value + 1}`);
    expect(squareLabel.text()).toContain(
      `Square: ${(value + 1) * (value + 1)}`,
    );
  });

  test('decrements the counter when -1 button is clciked twice', async () => {
    const [, btnDecrement] = wrapper.findAll('button');
    console.log(btnDecrement.html());
    await btnDecrement.trigger('click');
    await btnDecrement.trigger('click');

    const [counterLabel, squareLabel] = wrapper.findAll('h3');

    expect(counterLabel.text()).toContain(`Counter: ${value - decrements}`);
    expect(squareLabel.text()).toContain(
      `Square: ${(value - decrements) * (value - decrements)}`,
    );
  });
});
