import { ornaments, type OrnamentName } from '../ornaments';

/** Inlines an artboard SVG unchanged; its own style attribute positions it. */
export function Svg({ name }: { name: OrnamentName }) {
  return <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: ornaments[name] }} />;
}
