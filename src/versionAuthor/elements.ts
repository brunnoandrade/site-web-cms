import { cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'

type Props = Record<string, unknown> & { children?: ReactNode }

/** First element, from `node` down its children, whose props satisfy `match`. */
export const findElement = (
  node: ReactNode,
  match: (props: Props) => boolean,
): ReactElement<Props> | null => {
  if (Array.isArray(node)) {
    for (const child of node) {
      const found = findElement(child, match)
      if (found) return found
    }
    return null
  }
  if (!isValidElement<Props>(node)) return null
  return match(node.props) ? node : findElement(node.props.children, match)
}

/** Copy of the tree with `target` receiving the extra props. */
export const withProps = (node: ReactNode, target: ReactElement, props: Props): ReactNode => {
  if (Array.isArray(node)) return node.map((child) => withProps(child, target, props))
  if (!isValidElement<Props>(node)) return node
  if (node === target) return cloneElement(node, props)
  const { children } = node.props
  if (children === undefined) return node
  // Children go back the way they came (spread when a list), so React does not ask for keys.
  return Array.isArray(children)
    ? cloneElement(node, undefined, ...(withProps(children, target, props) as ReactNode[]))
    : cloneElement(node, undefined, withProps(children, target, props))
}
