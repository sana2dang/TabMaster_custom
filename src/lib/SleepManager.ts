import * as DeckyUI from '@decky/ui'
import { Unregisterer } from '@types'

interface SleepManager {
    RegisterForNotifyResumeFromSuspend: (cb: () => void) => Unregisterer
}

const sleepManagerFilter = (modExport: any) => {
    if (modExport?.RegisterForNotifyResumeFromSuspend) return modExport
}

/**
 * Finds Steam's sleep manager.
 * `findVar` only exists in newer Decky Loader builds, so fall back to `findModuleExport` on older ones.
 */
function findSleepManager(): SleepManager | undefined {
    const ui = DeckyUI as any

    try {
        if (typeof ui.findVar === 'function') {
            const found = ui.findVar(sleepManagerFilter)
            if (found) return found
        }
    } catch (e) {
        console.warn('TabMaster Custom: findVar failed, falling back to findModuleExport', e)
    }

    try {
        if (typeof ui.findModuleExport === 'function') {
            return ui.findModuleExport(sleepManagerFilter)
        }
    } catch (e) {
        console.warn('TabMaster Custom: could not find sleep manager', e)
    }

    return undefined
}

export const sleepManager = findSleepManager()
