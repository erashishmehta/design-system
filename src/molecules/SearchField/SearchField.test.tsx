import { fireEvent, render, screen } from '@/test-utils';
import { SearchField } from '@/molecules/SearchField/SearchField';

describe('SearchField', () => {
  it('submits the trimmed query', () => {
    const onSearch = jest.fn();
    render(<SearchField onSearch={onSearch} label="Search components" />);

    fireEvent.change(screen.getByRole('textbox', { name: 'Search components' }), {
      target: { value: '  Button  ' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledWith('Button');
  });
});
