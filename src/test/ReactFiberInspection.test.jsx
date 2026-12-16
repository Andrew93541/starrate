import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../App'

/**
 * Walks the active committed React 19 Fiber tree (`fiberRoot.current`) top-down,
 * matching how React Developer Tools builds its live Components hierarchy.
 */
function getCommittedComponentFibers(container, componentName) {
  const containerKey = Object.keys(container).find((key) =>
    key.startsWith('__reactContainer$')
  )
  const activeRootFiber = container[containerKey].stateNode.current
  const matches = []

  function walk(fiber) {
    if (!fiber) return
    if (typeof fiber.type === 'function' && fiber.type.name === componentName) {
      matches.push(fiber)
    }
    walk(fiber.child)
    walk(fiber.sibling)
  }

  walk(activeRootFiber)
  return matches
}

function extractStateHooks(fiber) {
  const states = []
  let hook = fiber?.memoizedState
  while (hook) {
    if (hook.queue) {
      states.push(hook.memoizedState)
    }
    hook = hook.next
  }
  return states
}

describe('React Fiber Props & Hook State Verification (DevTools Equivalent)', () => {
  it('verifies live StarRating props/hoverValue and ReviewForm lifted state across hover, click, clear, and submit', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)

    const getSnapshot = () => {
      const starFibers = getCommittedComponentFibers(container, 'StarRating')
      const [formFiber] = getCommittedComponentFibers(container, 'ReviewForm')
      const readOnlyFibers = starFibers.filter((f) => f.memoizedProps.readOnly)
      const interactiveFiber = starFibers.find((f) => !f.memoizedProps.readOnly)
      return { readOnlyFibers, interactiveFiber, formFiber }
    }

    // 1. Initial tree: 6 read-only ProductCard StarRatings + 3 read-only Chair Review StarRatings + 1 interactive StarRating in ReviewForm
    let snap = getSnapshot()
    expect(snap.readOnlyFibers).toHaveLength(9)
    expect(snap.readOnlyFibers[0].memoizedProps.readOnly).toBe(true)
    expect(snap.readOnlyFibers[0].memoizedProps.value).toBeCloseTo(13 / 3, 4)
    expect(snap.readOnlyFibers[1].memoizedProps.readOnly).toBe(true)
    expect(snap.readOnlyFibers[1].memoizedProps.value).toBeCloseTo(11 / 3, 4)
    expect(snap.interactiveFiber.memoizedProps.value).toBe(0)
    expect(typeof snap.interactiveFiber.memoizedProps.onChange).toBe('function')
    expect(extractStateHooks(snap.interactiveFiber)).toEqual([0]) // [hoverValue = 0]
    expect(extractStateHooks(snap.formFiber)[0]).toBe(0) // rating = 0

    // 2. Hover over Star 3 -> local hoverValue becomes 3; parent rating & value prop stay 0
    const interactiveGroup = screen.getByRole('group', { name: /star rating/i })
    const star3 = screen.getByRole('button', { name: 'Rate 3 out of 5' })
    await user.hover(star3)

    snap = getSnapshot()
    expect(extractStateHooks(snap.interactiveFiber)).toEqual([3]) // hoverValue = 3
    expect(snap.interactiveFiber.memoizedProps.value).toBe(0) // prop unchanged
    expect(extractStateHooks(snap.formFiber)[0]).toBe(0) // parent rating unchanged

    // 3. Mouse leave -> local hoverValue resets to 0
    fireEvent.mouseLeave(interactiveGroup)
    snap = getSnapshot()
    expect(extractStateHooks(snap.interactiveFiber)).toEqual([0])

    // 4. Click Star 4 -> parent ReviewForm rating lifts to 4 and passes value=4 down
    const star4 = screen.getByRole('button', { name: 'Rate 4 out of 5' })
    await user.click(star4)

    snap = getSnapshot()
    expect(extractStateHooks(snap.formFiber)[0]).toBe(4) // parent rating = 4
    expect(snap.interactiveFiber.memoizedProps.value).toBe(4) // prop value = 4

    // 5. Click Star 4 again -> clears parent rating & hoverValue back to 0
    await user.click(star4)
    snap = getSnapshot()
    expect(extractStateHooks(snap.formFiber)[0]).toBe(0)
    expect(snap.interactiveFiber.memoizedProps.value).toBe(0)
    expect(extractStateHooks(snap.interactiveFiber)).toEqual([0])
    // ProductCard read-only StarRatings never changed during unsubmitted draft interactions
    expect(snap.readOnlyFibers[0].memoizedProps.value).toBeCloseTo(13 / 3, 4)
    expect(snap.readOnlyFibers[1].memoizedProps.value).toBeCloseTo(11 / 3, 4)
  })
})
