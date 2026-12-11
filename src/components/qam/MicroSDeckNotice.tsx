import { CSSProperties } from 'react'
import { MicroSDeckInstallState } from '@lib'

interface MicroSDeckNoticeProps {
    intallState: MicroSDeckInstallState
    pluginVersion: string
    libVersion: string
    style?: CSSProperties
}

export const MicroSDeckNotice = ({ intallState, pluginVersion, libVersion, style }: MicroSDeckNoticeProps) => {
    let problem = ''
    let recommendation = ''

    switch (intallState) {
        case MicroSDeckInstallState.VERSION_TOO_LOW:
        case MicroSDeckInstallState.VERSION_TOO_HIGH:
            problem = 'MicroSDeck 플러그인이 필요한 탭이 있지만 버전이 맞지 않습니다. TabMaster는 {libVersion} 버전이 필요하지만 {pluginVersion} 버전이 설치되어 있습니다.'
                .replace('{libVersion}', libVersion)
                .replace('{pluginVersion}', pluginVersion)
            recommendation =
                intallState === MicroSDeckInstallState.VERSION_TOO_LOW
                    ? 'MicroSDeck을 안내된 버전으로 업데이트해 주세요.'
                    : '가능하면 TabMaster를 업데이트하거나, 안내된 버전의 MicroSDeck을 설치해 주세요.'
            break
        case MicroSDeckInstallState.VERSION_UNKOWN:
            problem = 'MicroSDeck 플러그인이 필요한 탭이 있지만, 필요한 버전이나 설치된 버전을 확인하지 못했습니다.'
            recommendation = 'TabMaster 또는 MicroSDeck을 업데이트해 보세요.'
            break
        case MicroSDeckInstallState.NOT_INSTALLED:
            problem = 'MicroSDeck 플러그인이 필요한 탭이 있지만 설치되어 있지 않습니다.'
            recommendation = '이 탭을 사용하려면 MicroSDeck을 설치해 주세요.'
    }

    return (
        <div style={style}>
            <div>{problem}</div>
            <div>{recommendation}</div>
            <div>
                {'그때까지 이 탭들은 라이브러리에 표시되지 않습니다.'}
            </div>
        </div>
    )
}
