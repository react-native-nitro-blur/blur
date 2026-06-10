import type {
  HybridView,
  HybridViewProps,
  HybridViewMethods,
} from 'react-native-nitro-modules'

export interface NitroBlurProps extends HybridViewProps {
   isRed: boolean
}

export interface NitroBlurMethods extends HybridViewMethods {}

export type NitroBlur = HybridView<NitroBlurProps, NitroBlurMethods, { ios: 'swift', android: 'kotlin' }>