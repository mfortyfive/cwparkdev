// Logos from Devicon (devicon.dev, MIT) for brands Simple Icons doesn't carry.
// Each file is imported as text at build time and reduced to its viewBox and path data,
// so it renders the same way as a Simple Icons logo (one amber color, no brand colors).
import csharpSvg from 'devicon/icons/csharp/csharp-plain.svg?raw'
import linkedinSvg from 'devicon/icons/linkedin/linkedin-plain.svg?raw'

export type Devicon = { viewBox: string; paths: string[] }

function parse(svg: string): Devicon {
  const viewBox = /viewBox="([^"]+)"/.exec(svg)?.[1] ?? '0 0 128 128'
  const paths = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((match) => match[1])
  return { viewBox, paths }
}

export const deviconCsharp = parse(csharpSvg)
export const deviconLinkedin = parse(linkedinSvg)
