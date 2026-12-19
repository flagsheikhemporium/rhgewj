// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from 'tsup'
export default defineConfig({ entry: {"index": "./src/index.ts", "provider": "./src/provider.ts", "router": "./src/router.ts", "activity": "./src/activity.ts", "protocol": "./src/protocol.ts", "pools": "./src/pools.ts", "fusion": "./src/fusion.ts", "fusion-provider": "./src/fusion-provider.ts", "fusion-protocol": "./src/fusion-protocol.ts"}, format: ['esm', 'cjs'], dts: true, sourcemap: true, clean: true, target: 'es2022', platform: 'neutral', external: [/^@anywalletkit\//, 'viem'] })
