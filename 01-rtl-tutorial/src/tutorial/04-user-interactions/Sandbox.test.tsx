import { render, screen,logRoles,fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Sandbox from './Sandbox'


describe('04-user-interactions', () => {
  test('screen Debug', () => {
     const { container } = render(<Sandbox />)
    screen.debug();
    logRoles(container)
  })
  test('should increment and decrement count using firEvent',() => {
    render(<Sandbox/>)
    const increaseButton = screen.getByRole('button',{name:/Increase/i})
    const decreaseButton = screen.getByRole('button', { name: /Decrease/i })
    expect(screen.getByText(/Count : 0/i)).toBeInTheDocument()

    fireEvent.click(increaseButton)
    expect(screen.getByText(/Count : 1/i)).toBeInTheDocument()

     fireEvent.click(decreaseButton)
     expect(screen.getByText(/Count : 0/i)).toBeInTheDocument()
  });

  test('should increment and decrement count using userEvent', async () => {
    render(<Sandbox />)
    const user = userEvent.setup()
        const increaseButton = screen.getByRole('button', { name: /Increase/i })
        const decreaseButton = screen.getByRole('button', { name: /Decrease/i })
        expect(screen.getByText(/Count : 0/i)).toBeInTheDocument()
        await user.click(increaseButton)
          expect(screen.getByText(/Count : 1/i)).toBeInTheDocument()
          await user.click(decreaseButton)
          expect(screen.getByText(/Count : 0/i)).toBeInTheDocument()
  })
  test('toggles between unlike and like buttons when clicked', async () => {
    render(<Sandbox/>)
    const user = userEvent.setup();


    const unlikeButton = screen.getByRole('button', { name: 'unlike button' })
    expect(unlikeButton).toBeInTheDocument();
    const likeButton = screen.queryByRole('button', { name: 'like button' })
    expect(likeButton).not.toBeInTheDocument();
    await user.click(unlikeButton)
     const unlikeButton1 = screen.queryByRole('button', {
       name: 'unlike button',
     })
     expect(unlikeButton1).not.toBeInTheDocument()
      const likeButton1 = screen.getByRole('button', { name: 'like button' })
      expect(likeButton1).toBeInTheDocument()

  })
})