// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from 'tsup'
export default defineConfig({ entry: {"index": "./src/index.ts", "config": "./src/config.ts", "verify": "./src/verify.ts", "pools": "./src/pools.ts", "provider": "./src/provider.ts", "activity": "./src/activity.ts", "protocol": "./src/protocol.ts"}, format: ['esm', 'cjs'], dts: true, sourcemap: true, clean: true, target: 'es2022', platform: 'neutral', external: [/^@anywalletkit\//, 'viem', /^@noble\//, /^@scure\//] })
