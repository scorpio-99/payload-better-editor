// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, renderHook } from '@testing-library/react'
import { useMainWrapperPortal } from '../../src/hooks/useMainWrapperPortal'

afterEach(() => {
  cleanup()
  document.body.innerHTML = ''
})

const mountAdmin = (): HTMLElement => {
  document.body.innerHTML =
    '<main class="collection-edit"><div class="collection-edit__main-wrapper"></div></main>'
  return document.querySelector<HTMLElement>('.collection-edit__main-wrapper')!
}

describe('useMainWrapperPortal', () => {
  it('clips the wrapper so scrollIntoView cannot move the overlay', () => {
    const wrapper = mountAdmin()
    const { result } = renderHook(() => useMainWrapperPortal(true))
    expect(result.current).toBe(wrapper)
    expect(wrapper.style.overflow).toBe('clip')
  })

  it('restores the wrapper styles when the editor closes', () => {
    const wrapper = mountAdmin()
    const { rerender } = renderHook(({ open }) => useMainWrapperPortal(open), {
      initialProps: { open: true },
    })
    rerender({ open: false })
    expect(wrapper.style.overflow).toBe('')
    expect(wrapper.style.height).toBe('')
    expect(document.body.style.overflow).toBe('')
  })
})
