import { getHostComponent, type HybridRef } from 'react-native-nitro-modules'
import NitroBlurConfig from '../nitrogen/generated/shared/json/NitroBlurConfig.json'
import type {
  NitroBlurProps,
  NitroBlurMethods,
} from './specs/nitro-blur.nitro'


export const NitroBlur = getHostComponent<NitroBlurProps, NitroBlurMethods>(
  'NitroBlur',
  () => NitroBlurConfig
)

export type NitroBlurRef = HybridRef<NitroBlurProps, NitroBlurMethods>
