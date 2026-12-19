// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from 'tsup'
export default defineConfig({ entry: { index: 'src/index.ts', bunker: 'src/bunker/index.ts' }, format: ['esm', 'cjs'], dts: true, sourcemap: true, clean: true, target: 'es2022', platform: 'neutral', external: ['@anywalletkit/core', '@anywalletkit/keyring', '@anywalletkit/swap2-assets', '@anywalletkit/protocol-swap2-core', '@anywalletkit/bunker', '@anywalletkit/kit'] })
