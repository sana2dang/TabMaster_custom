import { Field, Focusable } from '@decky/ui'
import { ReactNode } from 'react'
import { FaCircleExclamation } from 'react-icons/fa6'

interface ErrorNoticeProps {
    onDismiss: () => void
    children: ReactNode
}

export const ErrorNotice = ({ onDismiss, children }: ErrorNoticeProps) => {
    return (
        <div className='notice-field-cont' style={{ paddingBottom: '10px' }}>
            <Field
                description={
                    <div style={{ margin: '8px', fontSize: '12px' }}>
                        <Focusable
                            onActivate={() => {}}
                            onSecondaryButton={onDismiss}
                            onSecondaryActionDescription={'오류 지우기'}
                        >
                            <h3>
                                <FaCircleExclamation style={{ height: '.8em', marginRight: '5px' }} fill='red' />
                                {'Tab Master에 오류가 발생했습니다'}
                            </h3>
                            {children}
                        </Focusable>
                    </div>
                }
            />
        </div>
    )
}
