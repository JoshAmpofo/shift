import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import CheckIn from './CheckIn.jsx'

describe('CheckIn', () => {
  it('fires onSelect with a mood value', () => {
    const onSelect = vi.fn()
    render(<CheckIn onSelect={onSelect} />)
    fireEvent.click(screen.getByRole('button', { name: /steady/i }))
    expect(onSelect).toHaveBeenCalledWith('steady')
  })
})
