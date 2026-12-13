import { render, screen } from '@/test-utils';
import { Button } from '@/atoms/Button/Button';

describe('Button', () => {
  it('renders its label and forwards the disabled state', () => {
    render(<Button disabled>Save changes</Button>);

    expect(screen.getByRole('button', { name: 'Save changes' })).toBeDisabled();
  });
});
