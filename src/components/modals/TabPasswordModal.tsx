import { ConfirmModal, Field, TextField, showModal } from '@decky/ui'
import { useState } from 'react'
import { PythonInterop } from '../../lib/controllers/PythonInterop'

interface TabPasswordModalProps {
    onVerified: () => void
    closeModal?: () => void
}

/**
 * Modal that asks for the hide/show password before running an action.
 */
const TabPasswordModal = ({ onVerified, closeModal }: TabPasswordModalProps) => {
    const [password, setPassword] = useState('')

    const submit = async () => {
        closeModal?.()
        const result = await PythonInterop.verifyTabPassword(password)

        if (result instanceof Error) {
            PythonInterop.toast('Error', 'Failed to check password.')
        } else if (result) {
            onVerified()
        } else {
            PythonInterop.toast('Wrong password', 'The tab was not changed.')
        }
    }

    return (
        <ConfirmModal
            strTitle='Password Required'
            strOKButtonText='OK'
            onOK={submit}
            onCancel={() => closeModal?.()}
        >
            <Field
                description={
                    <TextField
                        // @ts-ignore
                        bIsPassword={true}
                        value={password}
                        placeholder='Enter password'
                        onChange={e => setPassword(e?.target.value)}
                    />
                }
            />
        </ConfirmModal>
    )
}

/**
 * Asks for the password and runs the action only if it is correct.
 * @param action The action to run after the password is verified.
 */
export function requireTabPassword(action: () => void) {
    showModal(<TabPasswordModal onVerified={action} />)
}
