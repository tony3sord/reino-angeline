import { SvgIcon } from '@mui/material';
import type { SvgIconProps } from '@mui/material';

export default function Crown(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 24 24" {...props}>
      <path d="M2 7l5 4 5-7 5 7 5-4-2 10H4L2 7z" />
      <path d="M4 19h16v2H4z" />
    </SvgIcon>
  );
}