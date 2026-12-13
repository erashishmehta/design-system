import { handleSearchSubmit } from './utils';

describe('handleSearchSubmit', () => {
  it('prevents the default and submits the trimmed query', () => {
    const preventDefault = jest.fn();
    const onSearch = jest.fn();

    handleSearchSubmit({ preventDefault }, '  Button  ', onSearch);

    expect(preventDefault).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('Button');
  });
});
