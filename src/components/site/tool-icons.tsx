import type { SVGProps } from "react";
import {
  siFigma,
  siGit,
  siGithub,
  siN8n,
  siNpm,
  siPostman,
  siVite,
  type SimpleIcon,
} from "simple-icons";

export type ToolIconProps = SVGProps<SVGSVGElement>;

function renderSimpleIcon(icon: SimpleIcon, props: ToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" role="img" {...props}>
      <path d={icon.path} />
    </svg>
  );
}

/** Official Visual Studio Code monochrome brand mark. */
export function VsCodeIcon(props: ToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" role="img" {...props}>
      <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" />
    </svg>
  );
}

export function GitIcon(props: ToolIconProps) {
  return renderSimpleIcon(siGit, props);
}

export function GitHubIcon(props: ToolIconProps) {
  return renderSimpleIcon(siGithub, props);
}

export function ViteIcon(props: ToolIconProps) {
  return renderSimpleIcon(siVite, props);
}

export function NpmIcon(props: ToolIconProps) {
  return renderSimpleIcon(siNpm, props);
}

export function PostmanIcon(props: ToolIconProps) {
  return renderSimpleIcon(siPostman, props);
}

export function FigmaIcon(props: ToolIconProps) {
  return renderSimpleIcon(siFigma, props);
}

/** Lovable monochrome brand mark. */
export function LovableIcon(props: ToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" role="img" {...props}>
      <path d="M7.2 2C4.328 2 2 4.328 2 7.2v12.8c0 1.105.895 2 2 2h12.8c2.872 0 5.2-2.328 5.2-5.2s-2.328-5.2-5.2-5.2h-4.4V7.2C12.4 4.328 10.072 2 7.2 2Z" />
    </svg>
  );
}

export function N8nIcon(props: ToolIconProps) {
  return renderSimpleIcon(siN8n, props);
}
