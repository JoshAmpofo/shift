import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Home from './Home.jsx'

describe('Home', () => {
  it('shows current streak and fires urge/slip callbacks', () => {
    const onUrge = vi.fn(); const onSlip = vi.fn(); const onStats = vi.fn()
    render(<Home streak={{ current: 3, longest: 8 }} onUrge={onUrge} onSlip={onSlip} onStats={onStats} />)
    expect(screen.getByText('3')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /need this right now/i }))
    expect(onUrge).toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: /slipped today/i }))
    expect(onSlip).toHaveBeenCalled()
  })
})
