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
            PythonInterop.toast('오류', '비밀번호를 확인하지 못했습니다.')
        } else if (result) {
            onVerified()
        } else {
            PythonInterop.toast('비밀번호가 틀렸습니다', '탭이 변경되지 않았습니다.')
        }
    }

    return (
        <ConfirmModal
            strTitle='비밀번호 입력'
            strOKButtonText='확인'
            onOK={submit}
            onCancel={() => closeModal?.()}
        >
            <Field
                description={
                    <TextField
                        // @ts-ignore
                        bIsPassword={true}
                        value={password}
                        placeholder='비밀번호를 입력하세요'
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
