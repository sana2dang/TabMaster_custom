import { DialogButton } from '@decky/ui'
import { TabMasterManager } from '@state'
import { trans_string as t } from '@utils'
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
            onOKActionDescription={t('LABEL_HIDE_TAB', 'Hide')}
        >
            {t('LABEL_HIDE_TAB', 'Hide')}
        </DialogButton>
    )
}
