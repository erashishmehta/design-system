import MuiButton, { type ButtonProps as MuiButtonProps } from '@mui/material/Button';
import styled from 'styled-components';

export type ButtonProps = MuiButtonProps;

export const StyledButton = styled(MuiButton)`
  border-radius: ${({ theme }) => theme.radii.control};
  padding: ${({ theme }) => `${theme.spacing(1)} ${theme.spacing(2)}`};
  text-transform: none;
`;
