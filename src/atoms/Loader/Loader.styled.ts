import MuiCircularProgress, {
  type CircularProgressProps
} from '@mui/material/CircularProgress';
import styled from 'styled-components';

export type LoaderProps = CircularProgressProps;

export const StyledLoader = styled(MuiCircularProgress)`
  vertical-align: middle;
`;
