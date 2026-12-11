import { DialogButton } from '@decky/ui'
import { TabMasterManager } from '@state'
import { TabContainer } from '@types'
import { requireTabPassword } from '../modals/TabPasswordModal'

interface TabActionButtionProps {
    tabContainer: TabContainer
    tabMasterManager: TabMasterManager
}

/**
 * The Hide button shown next to each visible tab. Asks for the password before hiding.
 */
export const TabActionsButton = ({ tabContainer, tabMasterManager }: TabActionButtionProps) => {
    const onClick = () => requireTabPassword(() => tabMasterManager.hideTab(tabContainer.id))

    return (
        <DialogButton
            style={{
                height: '40px',
                minWidth: '64px',
                width: 'auto',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '10px 12px',
                marginRight: '8px',
            }}
            onClick={onClick}
            onOKButton={onClick}
            onOKActionDescription={'숨기기'}
        >
            {'숨기기'}
        </DialogButton>
    )
}
