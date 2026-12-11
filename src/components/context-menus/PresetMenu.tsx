import { Menu, MenuGroup, MenuItem } from '@decky/ui'
import { Fragment } from 'react'
import { presetKeys } from '../../presets/presets'
import { TabMasterManager } from '@state'
import { compatCategoryToLabel, steamOSCompatCategoryToLabel } from '../filters/Filters'
import { trans_string as t, getAppCategoryLabels } from '@utils'
import { SteamPlatform } from '@types'
import { requireTabPassword } from '../modals/TabPasswordModal'

interface PresetMenuProps {
    tabMasterManager: TabMasterManager
    isMicroSDeckInstalled: boolean
}

export const PresetMenu = ({ tabMasterManager, isMicroSDeckInstalled }: PresetMenuProps) => {
    return (
        <Menu label={'빠른 탭'}>
            <PresetMenuItems tabMasterManager={tabMasterManager} isMicroSDeckInstalled={isMicroSDeckInstalled} />
        </Menu>
    )
}

interface PresetMenuItemsProps extends PresetMenuProps {}

export const PresetMenuItems = ({ tabMasterManager, isMicroSDeckInstalled }: PresetMenuItemsProps) => {
    function getActionDescription(name: string) {
        return { onOKActionDescription: `"${name}" 탭 만들기` }
    }

    const createPresetTab: TabMasterManager['createPresetTab'] = (...args) =>
        requireTabPassword(() => tabMasterManager.createPresetTab(...args))

    return (
        <>
            {presetKeys.map(presetName => {
                switch (presetName) {
                    case 'collection':
                        return (
                            <MenuGroup label={'컬렉션'}>
                                {collectionStore.userCollections
                                    .concat([
                                        { displayName: t('GameList_Category_Hidden', 'Hidden', true), id: 'hidden' },
                                    ] as any)
                                    .map(({ displayName, id }: { displayName: string; id: string }) => (
                                        <MenuItem
                                            onClick={() =>
                                                createPresetTab(
                                                    presetName,
                                                    displayName,
                                                    id,
                                                    displayName
                                                )
                                            }
                                            {...getActionDescription(displayName)}
                                        >
                                            {displayName}
                                        </MenuItem>
                                    ))}
                            </MenuGroup>
                        )
                    case 'installation':
                        return (
                            <MenuGroup label='설치 상태'>
                                {[
                                    t('LibraryTab_Installed', 'Installed', true),
                                    '미설치',
                                ].map(tabName => (
                                    <MenuItem
                                        onClick={() =>
                                            createPresetTab(
                                                presetName,
                                                tabName,
                                                tabName === t('LibraryTab_Installed', 'Installed', true)
                                            )
                                        }
                                        {...getActionDescription(tabName)}
                                    >
                                        {tabName}
                                    </MenuItem>
                                ))}
                            </MenuGroup>
                        )
                    case 'deck compatibility':
                        return (
                            <MenuGroup label={'Deck 호환성'}>
                                {[0, 1, 2, 3].map(level => {
                                    const tabName = compatCategoryToLabel(level)
                                    return (
                                        <MenuItem
                                            onClick={() => createPresetTab(presetName, tabName, level)}
                                            {...getActionDescription(tabName)}
                                        >
                                            {tabName}
                                        </MenuItem>
                                    )
                                })}
                            </MenuGroup>
                        )
                    case 'steamos compatibility':
                        return (
                            <MenuGroup label={'SteamOS 호환성'}>
                                {[0, 1, 2].map(level => {
                                    const tabName = steamOSCompatCategoryToLabel(level)
                                    return (
                                        <MenuItem
                                            onClick={() => createPresetTab(presetName, tabName, level)}
                                            {...getActionDescription(tabName)}
                                        >
                                            {tabName}
                                        </MenuItem>
                                    )
                                })}
                            </MenuGroup>
                        )
                    case 'platform':
                        return (
                            <MenuGroup label='플랫폼'>
                                {(['steam', 'nonSteam'] as SteamPlatform[]).map(platform => {
                                    const tabName =
                                        platform === 'nonSteam' ? t('LibraryTab_NonSteam', 'Non-Steam', true) : 'Steam'
                                    return (
                                        <MenuItem
                                            onClick={() =>
                                                createPresetTab(presetName, tabName, platform)
                                            }
                                            {...getActionDescription(tabName)}
                                        >
                                            {tabName}
                                        </MenuItem>
                                    )
                                })}
                            </MenuGroup>
                        )
                    case 'micro sd card':
                        return (
                            <MenuGroup
                                label={'MicroSD 카드'}
                                disabled={!isMicroSDeckInstalled}
                            >
                                <MenuItem
                                    onClick={() =>
                                        createPresetTab(
                                            presetName,
                                            '삽입된 카드'
                                        )
                                    }
                                    {...getActionDescription('삽입된 카드')}
                                >
                                    {'삽입된 카드'}
                                </MenuItem>
                                <MenuGroup label={'특정 카드'}>
                                    {window.MicroSDeck?.CardsAndGames.map(([card]) => {
                                        const tabName = card.name || card.uid
                                        return (
                                            <MenuItem
                                                onClick={() =>
                                                    createPresetTab(presetName, tabName, card.uid)
                                                }
                                                {...getActionDescription(tabName)}
                                            >
                                                {tabName}
                                            </MenuItem>
                                        )
                                    })}
                                </MenuGroup>
                            </MenuGroup>
                        )
                    case 'all games':
                        return (
                            <MenuItem
                                onClick={() => createPresetTab(presetName, '모든 게임')}
                                {...getActionDescription('모든 게임')}
                            >
                                모든 게임
                            </MenuItem>
                        )
                    default:
                        const tabName = getAppCategoryLabels(presetName as 'soundtracks' | 'software')
                        return (
                            <MenuItem
                                onClick={() => createPresetTab(presetName, tabName)}
                                {...getActionDescription(tabName)}
                            >
                                {tabName}
                            </MenuItem>
                        )
                }
            })}
        </>
    )
}
