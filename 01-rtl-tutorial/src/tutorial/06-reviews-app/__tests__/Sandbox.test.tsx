import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Sandbox from '../Sandbox'
import { getFormElements } from './Form.test'

describe('Reviews App', () => {
  test('renders reviews app title', () => {
    render(<Sandbox />)
    expect(
      screen.getByRole('heading', { level: 1, name: /reviews app/i }),
    ).toBeInTheDocument()
  })

  test('add new review when form is submitted', async () =>{
    const user = userEvent.setup();
    render(<Sandbox/>)
    const {emailInput,ratingSelect,textArea,submitButton} = getFormElements();

    await user.type(emailInput, 'test@test.com')
    await user.selectOptions(ratingSelect, '5')
    await user.type(textArea,'Great Product!')
    await user.click(submitButton)


    expect(screen.getByText('test@test.com')).toBeInTheDocument();
    expect(screen.getByText('Great Product!')).toBeInTheDocument()
    const stars = '⭐'.repeat(Number('5'))
    expect(screen.getByText(stars)).toBeInTheDocument()
  })



   test('alternative add new review when form is submitted', async () => {
     const user = userEvent.setup()
     render(<Sandbox />)

     const reviews = screen.queryAllByRole('article')
     expect(reviews).toHaveLength(0)


     const { emailInput, ratingSelect, textArea, submitButton } =
       getFormElements()

     await user.type(emailInput, 'test@test.com')
     await user.selectOptions(ratingSelect, '5')
     await user.type(textArea, 'Great Product!')
     await user.click(submitButton)

     expect(screen.getAllByRole('article')).toHaveLength(1)
   
   })

})
