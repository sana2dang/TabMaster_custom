import { DialogButton, Field, Focusable, quickAccessMenuClasses } from '@decky/ui'
import { useState } from 'react'

import { useTabMasterContext, CustomTabContainer, TabMasterManager } from '@state'

import { QamStyles } from '../styles/QamStyles'
import { MicroSDeckInstallState, MicroSDeckInterop, microSDeckLibVersion, LogController } from '@lib'
import { MicroSDeckNotice } from './MicroSDeckNotice'
import { GITHUB_URL, DISCORD_URL } from '../../constants'
import { InvalidSettingsNotice } from './InvalidSettingsNotice'
import { TabsPanelSection } from './TabsPanelSection'
import { ErrorNotice } from './ErrorNotice'

export type TabIdEntryType = {
    id: string
}

/**
 * The Quick Access Menu content for TabMaster.
 */
export const QuickAccessContent = ({}) => {
    const [microSDeckNoticeHidden, setMicroSDeckNoticeHidden] = useState(MicroSDeckInterop.noticeHidden)
    const [showError, setShowError] = useState(LogController.errorFlag)
    const { visibleTabsList, tabMasterManager } = useTabMasterContext()
    const [showResetTabs, setShowResetTabs] = useState(tabMasterManager.invalidSettingsLoaded.isTrue)

    const microSDeckInstallState = MicroSDeckInterop.getInstallState()
    const isMicroSDeckInstalled = microSDeckInstallState === MicroSDeckInstallState.VERSION_COMPATIBLE
    const hasSdTabs = !!visibleTabsList.find(tabContainer => (tabContainer as CustomTabContainer).dependsOnMicroSDeck)

    const confirmTabReset = async () => {
        await tabMasterManager.invalidSettingsLoaded.confirmReset()
        setShowResetTabs(false)
    }

    const support = (
        <div style={{ wordWrap: 'break-word' }}>
            {'문의는'}
            <br />
            <a href={GITHUB_URL}>{GITHUB_URL}</a>
            <br />
            {'또는'}
            <br />
            <a href={DISCORD_URL}>{DISCORD_URL}</a>
            <br />
            {'로 해 주세요.'}
        </div>
    )

    return (
        <div className='tab-master-scope'>
            {showError && (
                <ErrorNotice onDismiss={() => setShowError((LogController.errorFlag = false))}>{support}</ErrorNotice>
            )}
            {showResetTabs && <InvalidSettingsNotice onOk={confirmTabReset}>{support}</InvalidSettingsNotice>}
            {hasSdTabs && !isMicroSDeckInstalled && !microSDeckNoticeHidden && (
                <div className='notice-field-cont' style={{ paddingBottom: '10px' }}>
                    <Field>
                        <MicroSDeckNotice
                            intallState={microSDeckInstallState}
                            pluginVersion={window.MicroSDeck?.Version ?? ''}
                            libVersion={microSDeckLibVersion}
                            style={{ margin: '8px', fontSize: '11px' }}
                        />
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <DialogButton
                                style={{ margin: '10px 8px 0px', width: 'auto' }}
                                onClick={() => {
                                    MicroSDeckInterop.noticeHidden = true
                                    setMicroSDeckNoticeHidden(true)
                                }}
                            >
                                {'안내 숨기기'}
                            </DialogButton>
                        </div>
                    </Field>
                </div>
            )}
            <QamStyles />
            {!showResetTabs && (
                <Focusable>
                    {<TabsPanelSection isMicroSDeckInstalled={isMicroSDeckInstalled} />}
                    {hasSdTabs && !isMicroSDeckInstalled && microSDeckNoticeHidden && (
                        <Focusable onActivate={() => {}}>
                            <MicroSDeckNotice
                                intallState={microSDeckInstallState}
                                pluginVersion={window.MicroSDeck?.Version ?? ''}
                                libVersion={microSDeckLibVersion}
                                style={{ margin: '8px', fontSize: '11px' }}
                            />
                        </Focusable>
                    )}
                </Focusable>
            )}
        </div>
    )
}

export interface QuickAccessTitleViewProps {
    title: string
    tabMasterManager: TabMasterManager
}

export const QuickAccessTitleView = ({ title }: QuickAccessTitleViewProps) => {
    return (
        <Focusable
            style={{
                display: 'flex',
                padding: '0',
                flex: 'auto',
                boxShadow: 'none',
            }}
            className={quickAccessMenuClasses.Title}
        >
            <div style={{ marginRight: 'auto' }}>{title}</div>
        </Focusable>
    )
}
