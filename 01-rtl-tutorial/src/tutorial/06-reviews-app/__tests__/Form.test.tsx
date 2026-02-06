import { render, screen } from '@testing-library/react'
import Form from '../Form'
import userEvent from '@testing-library/user-event'

export const getFormElements = () => {
  const emailInput = screen.getByRole('textbox', { name: /email/i })
  const ratingSelect = screen.getByRole('combobox', { name: /rating/i })
  const textArea = screen.getByRole('textbox', { name: /your review/i })
  const submitButton = screen.getByRole('button', { name: /submit review/i })
  return {
    emailInput,
    ratingSelect,
    textArea,
    submitButton,
  }
}

describe('Review Form', () => {
  const mockOnSubmit = vi.fn()

  beforeEach(() => {
    mockOnSubmit.mockClear()
  })
  test('renders form elements correctly', () => {
    render(<Form onSubmit={mockOnSubmit} />)
    const { emailInput, ratingSelect, textArea, submitButton } =
      getFormElements()
    expect(emailInput).toHaveValue('')
    expect(ratingSelect).toHaveValue('')
    expect(textArea).toHaveValue('')
    expect(submitButton).toBeInTheDocument()
  })

   test('shows error message when review is too short', async () => {
    const user = userEvent.setup();
    render(<Form onSubmit={mockOnSubmit} />)
    const { emailInput, ratingSelect, textArea, submitButton } =
      getFormElements()
      await user.type(emailInput, 'akin@akin.com')
      await user.selectOptions(ratingSelect,'4')
      await user.type(textArea, 'short');
      await user.click(submitButton);

      expect(screen.getByText(/Review must be at least 10 characters long/i)).toBeInTheDocument();
      expect(mockOnSubmit).not.toHaveBeenCalled();
  })

  test('submit form with valid data', async () => {
    const user = userEvent.setup()
    render(<Form onSubmit={mockOnSubmit} />)
    const { emailInput, ratingSelect, textArea, submitButton } =
      getFormElements()
    await user.type(emailInput, 'akin@akin.com')
    await user.selectOptions(ratingSelect, '4')
    await user.type(textArea, 'short bui very effective would recommend')
    await user.click(submitButton)

    expect(mockOnSubmit).toHaveBeenCalledTimes(1)
    expect(mockOnSubmit).toHaveBeenCalledWith({
      email: 'akin@akin.com',
      rating: '4',
      text: 'short bui very effective would recommend',
    })
  })

})
