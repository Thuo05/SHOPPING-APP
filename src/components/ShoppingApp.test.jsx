import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'
import ShoppingApp from './ShoppingApp.jsx'

test('renders product list and adds items to cart', async () => {
  render(<ShoppingApp />)

  expect(screen.getByRole('heading', { name: /shopping app/i })).toBeInTheDocument()
  expect(screen.getByText(/Apple/i)).toBeInTheDocument()
  expect(screen.getByText(/Banana/i)).toBeInTheDocument()
  expect(screen.getByText(/Cart is empty/i)).toBeInTheDocument()

  const addButtons = screen.getAllByRole('button', { name: /add to cart/i })
  await userEvent.click(addButtons[0])

  expect(screen.getByText(/Items: 1/i)).toBeInTheDocument()
  expect(screen.getByText(/Total: \$0\.99/i)).toBeInTheDocument()
})
