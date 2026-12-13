import { render, screen } from '@/test-utils';
import { SiteHeader } from '@/organisms/SiteHeader/SiteHeader';

describe('SiteHeader', () => {
  it('renders the brand, navigation, and component search', () => {
    render(<SiteHeader onSearch={jest.fn()} />);

    expect(screen.getByRole('link', { name: 'Design system home' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Search components' })).toBeInTheDocument();
  });
});
