import { render, screen } from '@/test-utils';
import { Loader } from '@/atoms/Loader/Loader';

describe('Loader', () => {
  it('renders an accessible progress indicator with a default label', () => {
    render(<Loader />);

    expect(
      screen.getByRole('progressbar', { name: 'Loading' })
    ).toBeInTheDocument();
  });

  it('forwards a custom label and determinate value', () => {
    render(
      <Loader aria-label="Uploading file" variant="determinate" value={60} />
    );

    expect(
      screen.getByRole('progressbar', { name: 'Uploading file' })
    ).toHaveAttribute('aria-valuenow', '60');
  });
});
