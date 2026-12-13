import { DialogButton, Field, showModal } from '@decky/ui'
import { FaCircleExclamation } from 'react-icons/fa6'
import { DestructiveModal } from '../generic/DestructiveModal'
import { ReactNode } from 'react'

interface InvalidSettingsAlertProps {
    onOk: () => void
    children: ReactNode
}

export const InvalidSettingsNotice = ({ onOk, children }: InvalidSettingsAlertProps) => {
    const confMsg = '초기화'

    const onConfirm = () => {
        showModal(
            <DestructiveModal onOK={onOk} strTitle={'탭 초기화'}>
                {'탭을 초기화할까요? ~/homebrew/settings/TabMasterCustom 에 백업이 만들어집니다.'}
            </DestructiveModal>
        )
    }

    return (
        <div className='notice-field-cont' style={{ paddingBottom: '10px' }}>
            <Field
                description={
                    <div style={{ margin: '8px', fontSize: '12px' }}>
                        <h3>
                            <FaCircleExclamation style={{ height: '.8em', marginRight: '5px' }} fill='red' />
                            {'설정을 불러올 수 없습니다'}
                        </h3>
                        <div>
                            {'설정 파일이 예상한 형식이 아니어서 불러오지 못했습니다. Steam 변경이나 TabMaster 버그 등 여러 원인이 있을 수 있습니다. 계속하려면 문제를 해결해야 합니다. 또는 탭 설정을 기본값으로 초기화할 수 있습니다. 초기화하면 모든 설정이 지워지지만, 현재 설정은 자동으로 백업됩니다. 이후 업데이트로 문제가 해결되더라도 백업은 직접 복원해야 합니다.'}
                        </div>
                        {children}
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <DialogButton
                                style={{ margin: '10px 8px 0px', width: 'auto' }}
                                onClick={onConfirm}
                                onOKActionDescription={confMsg}
                            >
                                {confMsg}
                            </DialogButton>
                        </div>
                    </div>
                }
            />
        </div>
    )
}
