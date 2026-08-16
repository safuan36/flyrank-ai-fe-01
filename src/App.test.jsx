import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'

function enterValidDetails() {
  fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Ada Lovelace' } })
  fireEvent.change(screen.getByLabelText(/^email$/i), { target: { value: 'ada@example.com' } })
  fireEvent.click(screen.getByLabelText(/important updates only/i))
}

describe('settings form', () => {
  it('shows field validation errors and no success state for an empty submission', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText('Please enter your full name.')).toBeInTheDocument()
    expect(screen.getByText('Please enter your email address.')).toBeInTheDocument()
    expect(screen.getByText('Please choose a notification preference.')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('rejects an invalid email and clears its error when corrected', () => {
    render(<App />)
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Ada Lovelace' } })
    fireEvent.change(screen.getByLabelText(/^email$/i), { target: { value: 'abc' } })
    fireEvent.click(screen.getByLabelText(/all notifications/i))
    fireEvent.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    fireEvent.change(screen.getByLabelText(/^email$/i), { target: { value: 'ada@example.com' } })

    expect(screen.queryByText('Enter a valid email address.')).not.toBeInTheDocument()
  })

  it('shows a success state after a valid submission', () => {
    render(<App />)
    enterValidDetails()

    fireEvent.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByRole('status')).toHaveTextContent('Your settings have been saved.')
  })

  it('continues to show the success state on repeated valid submissions', () => {
    render(<App />)
    enterValidDetails()

    fireEvent.click(screen.getByRole('button', { name: /save settings/i }))
    fireEvent.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByRole('status')).toHaveTextContent('Your settings have been saved.')
  })
})
