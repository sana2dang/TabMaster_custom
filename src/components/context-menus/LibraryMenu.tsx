import {
    Menu,
    MenuItem,
    Focusable,
    MenuGroup,
    ReorderableEntry,
    ReorderableList,
    MenuItemProps,
    gamepadContextMenuClasses,
} from '@decky/ui'
import { Fragment, useState } from 'react'
import { TabMasterManager, TabMasterContextProvider, useTabMasterContext } from '@state'
import { LibraryMenuStyles } from '../styles/LibraryMenuStyles'
import { TabListLabel } from '../other/TabListLabel'
import { MicroSDeckInterop } from '@lib'
import { TabIdEntryType } from '../qam/QuickAccessContent'
import { trans_string as t } from '@utils'
import { TabContainer } from '@types'
import { requireTabPassword } from '../modals/TabPasswordModal'

export interface LibraryMenuProps {
    closeMenu: () => void
    selectedTabId: string
    tabMasterManager: TabMasterManager
}

/**
 * The library context menu for configuring tab master.
 */
export const LibraryMenu = ({ closeMenu, selectedTabId, tabMasterManager }: LibraryMenuProps) => {
    const isMicroSDeckInstalled = MicroSDeckInterop.isInstallOk()

    return (
        <Menu
            //@ts-ignore
            label={
                <div>
                    <h3 style={{ margin: 0 }}>Tab Master</h3>
                    <small>{tabMasterManager.getTabs().tabsMap.get(selectedTabId)?.title}</small>
                </div>
            }
        >
            <LibraryMenuStyles />
            <TabMasterContextProvider tabMasterManager={tabMasterManager}>
                <LibraryMenuItems
                    selectedTabId={selectedTabId}
                    closeMenu={closeMenu}
                    isMicroSDeckInstalled={isMicroSDeckInstalled}
                />
            </TabMasterContextProvider>
        </Menu>
    )
}

interface LibraryMenuItemsProps extends Omit<LibraryMenuProps, 'tabMasterManager'> {
    isMicroSDeckInstalled: boolean
}

/**
 * The menu items for the library context menu (in a separate component to manage state correctly)
 */
const LibraryMenuItems = ({ selectedTabId, closeMenu, isMicroSDeckInstalled }: LibraryMenuItemsProps) => {
    const { visibleTabsList, hiddenTabsList, tabMasterManager } = useTabMasterContext()
    const tabTitle = tabMasterManager.getTabs().tabsMap.get(selectedTabId)?.title

    return (
        <>
            <MenuGroup label={t('LABEL_REORDER_TABS', 'Reorder Tabs')}>
                <Focusable
                    style={{ width: '240px', background: '#23262e', margin: '0' }}
                    className='tab-master-library-menu-reorderable-group'
                    onOKActionDescription=''
                >
                    <ReorderableList<TabIdEntryType>
                        entries={visibleTabsList.map(tabContainer => {
                            return {
                                label: (
                                    <TabListLabel
                                        tabContainer={tabContainer}
                                        microSDeckDisabled={!isMicroSDeckInstalled}
                                        style={{ marginLeft: '12px' }}
                                    />
                                ),
                                position: tabContainer.position,
                                data: { id: tabContainer.id },
                            }
                        })}
                        onSave={(entries: ReorderableEntry<TabIdEntryType>[]) => {
                            const currentOrder = visibleTabsList
                                .sort((a, b) => a.position - b.position)
                                .map(entry => entry.id)
                            const newOrder = entries.map(entry => entry.data!.id)

                            if (JSON.stringify(currentOrder) !== JSON.stringify(newOrder))
                                tabMasterManager.reorderTabs(newOrder)
                        }}
                    />
                </Focusable>
            </MenuGroup>
            {hiddenTabsList.length > 0 && (
                <MenuGroup label={t('LABEL_UNHIDE_TABS', 'Unhide Tabs')} disabled={hiddenTabsList.length === 0}>
                    <HiddenItems
                        onSelectTab={id => requireTabPassword(() => tabMasterManager.showTab(id))}
                        hiddenTabsList={hiddenTabsList}
                        isMicroSDeckInstalled={isMicroSDeckInstalled}
                    />
                </MenuGroup>
            )}
            <div className={gamepadContextMenuClasses.ContextMenuSeparator} />
            <MenuItem
                onClick={() => requireTabPassword(() => tabMasterManager.hideTab(selectedTabId))}
                onOKActionDescription={`${t('LABEL_HIDE_TAB', 'Hide')} "${tabTitle}"`}
            >
                {t('LABEL_HIDE_TAB', 'Hide')}
            </MenuItem>
        </>
    )
}

interface HiddenItemsProps {
    hiddenTabsList: TabContainer[]
    isMicroSDeckInstalled: boolean
    onSelectTab: (id: TabContainer['id']) => void
}

/**
 * The group of hidden tab menu items
 */
const HiddenItems = ({ hiddenTabsList, isMicroSDeckInstalled, onSelectTab }: HiddenItemsProps) => {
    const [_refresh, setRefresh] = useState(true)
    return (
        <>
            {hiddenTabsList.map(tabContainer => (
                <MenuItemNoClose
                    onOKActionDescription={t('LABEL_TAB_UNHIDE', 'Unhide')}
                    onClick={() => {
                        onSelectTab(tabContainer.id)
                        setRefresh(refresh => !refresh)
                    }}
                >
                    <TabListLabel tabContainer={tabContainer} microSDeckDisabled={!isMicroSDeckInstalled} />
                </MenuItemNoClose>
            ))}
        </>
    )
}

interface MenuItemNoCloseProps extends Omit<
    MenuItemProps,
    'bInteractableItem' | 'onSelected' | 'onMouseEnter' | 'onMoveRight' | 'selected' | 'bPlayAudio' | 'tone'
> {
    className?: string
}

/**
 * Menu items that won't automatically close the menu when clicking
 */
const MenuItemNoClose = ({ onClick, disabled, className, children, ...props }: MenuItemNoCloseProps) => {
    return (
        <Focusable
            className={
                `${gamepadContextMenuClasses.contextMenuItem} contextMenuItem` +
                (className ? ` ${className}` : '') +
                (disabled ? ' disabled' : '')
            }
            focusClassName={gamepadContextMenuClasses.Focused}
            onActivate={disabled ? undefined : onClick}
            noFocusRing={true}
            {...props}
        >
            {children}
        </Focusable>
    )
}
