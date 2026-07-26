import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import Breathing from './Breathing.jsx'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

describe('Breathing', () => {
  it('calls onFinish(false) when exited early', () => {
    const onFinish = vi.fn()
    render(<Breathing onFinish={onFinish} />)
    fireEvent.click(screen.getByRole('button', { name: /exit/i }))
    expect(onFinish).toHaveBeenCalledWith(false)
  })
  it('calls onFinish(true) after 120 seconds', () => {
    const onFinish = vi.fn()
    render(<Breathing onFinish={onFinish} />)
    act(() => { vi.advanceTimersByTime(120_000) })
    expect(onFinish).toHaveBeenCalledWith(true)
    expect(onFinish).toHaveBeenCalledTimes(1)
  })
})
