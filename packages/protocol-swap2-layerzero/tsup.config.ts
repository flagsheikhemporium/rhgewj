// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import {defineConfig} from "tsup";
export default defineConfig({entry: ["src/index.ts", "src/server.ts"], format: ["esm", "cjs"], dts: true, sourcemap: true, clean: true, target: "es2022", platform: "neutral"});
