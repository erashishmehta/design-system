import { StyledLoader, type LoaderProps } from './Loader.styled';

export type { LoaderProps };

export const Loader = ({
  'aria-label': ariaLabel = 'Loading',
  ...props
}: LoaderProps) => <StyledLoader aria-label={ariaLabel} {...props} />;
