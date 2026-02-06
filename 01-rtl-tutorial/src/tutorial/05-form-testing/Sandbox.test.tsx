import { logRoles, render, screen } from '@testing-library/react'
import Sandbox from './Sandbox'
import userEvent, { UserEvent } from '@testing-library/user-event'

const getFormElements = () => {
  const elements = {
    emailInputElement: screen.getByRole('textbox', { name: /email/i }),
    passwordInputElement: screen.getByLabelText('Password'),
    confirmPasswordInputElement: screen.getByLabelText(/Confirm Password/i),
    submitButton: screen.getByRole('button', { name: /submit/i }),
  }
  return elements
}

describe('05-form-testing', () => {
  let user: UserEvent
  beforeEach(() => {
    user = userEvent.setup()
    render(<Sandbox />)
  })

  test('inputs should be initially empty', () => {
    // const {container} = render(<Sandbox/>)
    // screen.debug();
    // logRoles(container);
    const {
      emailInputElement,
      passwordInputElement,
      confirmPasswordInputElement,
    } = getFormElements()
    expect(emailInputElement).toHaveValue('')

    expect(passwordInputElement).toHaveValue('')

    expect(confirmPasswordInputElement).toHaveValue('')
  })
  test('should be able to type in the input', async () => {
    // const user = userEvent.setup();
    // render(<Sandbox/>)
    const {
      emailInputElement,
      passwordInputElement,
      confirmPasswordInputElement,
    } = getFormElements()

    await user.type(emailInputElement, 'test@text.com')
    expect(emailInputElement).toHaveValue('test@text.com')

    await user.type(passwordInputElement, 'DaveBillion')
    expect(passwordInputElement).toHaveValue('DaveBillion')

    await user.type(confirmPasswordInputElement, 'DaveBillion')
    expect(confirmPasswordInputElement).toHaveValue('DaveBillion')
  })

  test('should show email error if email is invalid', async() => {
    const { emailInputElement, submitButton } = getFormElements()
    expect(screen.queryByText(/invalid email/i)).not.toBeInTheDocument();

    await user.type(emailInputElement, 'invalid')
    await user.click(submitButton)
     expect(screen.getByText(/invalid email/i)).toBeInTheDocument()

  })

    test('should show password error if password is less than 5  characters', async () => {
      const { emailInputElement, submitButton, passwordInputElement } = getFormElements()
      expect(
        screen.queryByText(/Password must be at least 5 characters/i),
      ).not.toBeInTheDocument()

      await user.type(emailInputElement, 'test@text.com')
      await user.type(passwordInputElement, 'fail')
      await user.click(submitButton)
      expect(
        screen.getByText(/Password must be at least 5 characters/i),
      ).toBeInTheDocument()
    })

     test('should show error if password do not match', async () => {
       const {
         emailInputElement,
         submitButton,
         passwordInputElement,
         confirmPasswordInputElement,
       } = getFormElements()
       const errorMsg = /Password Must Match/i
       expect(
         screen.queryByText(errorMsg),
       ).not.toBeInTheDocument()

       await user.type(emailInputElement, 'test@text.com')
       await user.type(passwordInputElement, 'passed')
       await user.type(confirmPasswordInputElement, 'incorrect')
       await user.click(submitButton)
       expect(screen.getByText(errorMsg)).toBeInTheDocument()
     })
       test('should show no error message and clear fields', async () => {
         const {
           emailInputElement,
           submitButton,
           passwordInputElement,
           confirmPasswordInputElement,
         } = getFormElements()

         await user.type(emailInputElement, 'test@text.com')
         await user.type(passwordInputElement, 'passed')
         await user.type(confirmPasswordInputElement, 'passed')
         await user.click(submitButton)

         expect(screen.queryByText(/invalid email/i)).not.toBeInTheDocument()
         expect(
           screen.queryByText(/Password must be at least 5 characters/i),
         ).not.toBeInTheDocument()
         expect(
           screen.queryByText(/Password Must Match/i),
         ).not.toBeInTheDocument()

        // Verify Empty values 
         expect(emailInputElement).toHaveValue('')
          expect(passwordInputElement).toHaveValue('')
           expect(confirmPasswordInputElement).toHaveValue('')
           

       })
})
